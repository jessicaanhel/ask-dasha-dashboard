import requests
from flask import Blueprint, jsonify, request

from scrapers.apartment import get_apartment
from scrapers.cbs_house_prices import (
    NETHERLANDS,
    get_sale_prices,
    municipality_key,
    summarize_prices,
)
from scrapers.cbs_postcode import get_postcode_stats
from scrapers.hypotheker import FIXED_PERIODS, RATE_BASES, get_mortgage_rates
from services.cache import cached
from services.mortgage import (
    DEFAULT_TAX_RATE,
    LOAN_TYPES,
    add_sale_projection,
    break_even_savings_rate,
    build_schedule,
    compare_annuity_with_saving,
    summarize,
    summarize_by_year,
    summarize_milestones,
)
from services.response import data_response
from services.visitor_limits import VisitorLimit, visitor_id

mortgage_bp = Blueprint("mortgage", __name__)

# name -> (default, min, max); all amounts in EUR
PARAMS = {
    "loan_amount": (420000, 1000, 5000000),
    "interest_rate": (0.041, 0, 0.2),
    # Dutch mortgage interest is only deductible for 30 years
    "years": (30, 1, 30),
    "woz_value": (450000, 0, 10000000),
    "tax_rate": (DEFAULT_TAX_RATE, 0, 0.6),
    "extra_payment": (0, 0, 100000),
    # Only used for the "if I sell after N years" projection
    "purchase_price": (450000, 0, 10000000),
    "price_growth": (0.03, -0.2, 0.3),
    # Transfer tax (2%, 0% for starters) + notary, valuation and advice
    "buying_costs": (0.04, 0, 0.2),
    # Estate agent and notary when selling
    "selling_costs": (0.015, 0, 0.2),
    # Interest on money put aside in the annuity vs linear comparison; 0 = kept at home
    "savings_rate": (0, 0, 0.1),
}


def read_params():
    values = {}

    for name, (default, minimum, maximum) in PARAMS.items():
        error_message = f"'{name}' must be a number between {minimum} and {maximum}"

        # Not using request.args.get(type=float): it silently falls back to the default on bad input
        raw_value = request.args.get(name)
        try:
            value = default if raw_value is None else float(raw_value)
        except ValueError:
            raise ValueError(error_message)

        if not minimum <= value <= maximum:
            raise ValueError(error_message)
        values[name] = value

    values["years"] = int(values["years"])

    loan_type = request.args.get("loan_type", "annuity")
    if loan_type not in LOAN_TYPES:
        raise ValueError(f"'loan_type' must be one of: {', '.join(LOAN_TYPES)}")
    values["loan_type"] = loan_type

    return values


def schedule_for(params, extra_payment):
    return build_schedule(
        params["loan_amount"],
        params["interest_rate"],
        params["years"],
        params["woz_value"],
        params["tax_rate"],
        extra_payment,
        params["loan_type"],
    )


@mortgage_bp.route("/api/mortgage")
def mortgage():
    try:
        params = read_params()
    except ValueError as error:
        return jsonify({"error": str(error)}), 400

    schedule = schedule_for(params, params["extra_payment"])
    summary = summarize(schedule)
    summary["first_net_payment"] = schedule[0]["net_payment"]
    summary["last_payment"] = schedule[-1]["payment"]
    summary["last_net_payment"] = schedule[-1]["net_payment"]

    # Same loan without the extra payment, to show what the extra saves
    if params["extra_payment"] > 0:
        baseline = summarize(schedule_for(params, 0))
        summary["interest_saved"] = round(baseline["total_interest"] - summary["total_interest"], 2)
        summary["months_saved"] = baseline["payoff_months"] - summary["payoff_months"]
    else:
        summary["interest_saved"] = 0
        summary["months_saved"] = 0

    return data_response(
        {
            "params": params,
            "summary": summary,
            "yearly": summarize_by_year(schedule),
            "milestones": add_sale_projection(
                summarize_milestones(schedule, params["loan_amount"]),
                params["loan_amount"],
                params["purchase_price"],
                params["price_growth"],
                params["buying_costs"],
                params["selling_costs"],
            ),
            "annuity_vs_linear": annuity_vs_linear(params),
        },
        "live",
    )


def annuity_vs_linear(params):
    # Without extra payments, so only the loan type differs between the two schedules
    schedules = {
        loan_type: build_schedule(
            params["loan_amount"],
            params["interest_rate"],
            params["years"],
            params["woz_value"],
            params["tax_rate"],
            0,
            loan_type,
        )
        for loan_type in LOAN_TYPES
    }
    comparison = compare_annuity_with_saving(
        schedules["annuity"], schedules["linear"], params["savings_rate"]
    )
    comparison["break_even_savings_rate"] = break_even_savings_rate(
        schedules["annuity"], schedules["linear"]
    )
    return comparison


# Rates change once a day, so there's no point asking more often
RATES_CACHE_SECONDS = 3 * 3600


@mortgage_bp.route("/api/mortgage/rates")
def bank_rates():
    # Compared as strings, so bad input like "x" is rejected instead of falling back to a default
    loan_type = request.args.get("loan_type", "annuity")
    rate_basis = request.args.get("rate_basis", "0")
    fixed_period = request.args.get("fixed_period", "10")

    if loan_type not in LOAN_TYPES:
        return jsonify({"error": f"'loan_type' must be one of: {', '.join(LOAN_TYPES)}"}), 400
    if rate_basis not in [str(value) for value in RATE_BASES]:
        return jsonify({"error": f"'rate_basis' must be one of: {RATE_BASES}"}), 400
    if fixed_period not in [str(value) for value in FIXED_PERIODS]:
        return jsonify({"error": f"'fixed_period' must be one of: {FIXED_PERIODS}"}), 400
    rate_basis = int(rate_basis)
    fixed_period = int(fixed_period)

    try:
        payload = cached(
            f"mortgage_rates:{loan_type}:{rate_basis}:{fixed_period}",
            RATES_CACHE_SECONDS,
            lambda: get_mortgage_rates(loan_type, rate_basis, fixed_period),
            # If De Hypotheker is down, the last good rates are better than nothing; their own
            # "updated_at" date shows on the page, so nobody mistakes them for today's
            stale_on_error=True,
        )
    except (requests.RequestException, KeyError, ValueError):
        # No mock fallback on purpose: made-up bank rates would be misleading here
        return jsonify({"error": "Could not load mortgage rates from De Hypotheker"}), 502

    return data_response(payload, "live")


# CBS updates these numbers once a year
POSTCODE_CACHE_SECONDS = 24 * 3600


@mortgage_bp.route("/api/mortgage/postcode")
def postcode_stats():
    # Accepts "1062", "1062KT" or "1062 kt"; CBS statistics are per 4-digit postcode
    raw = request.args.get("postcode", "").replace(" ", "")
    digits = raw[:4]
    if not (digits.isdigit() and 1000 <= int(digits) <= 9999):
        return jsonify({"error": "Enter a Dutch postcode, e.g. 1062 or 1062KT"}), 400

    stats = cached(
        f"postcode_stats:{digits}",
        POSTCODE_CACHE_SECONDS,
        lambda: get_postcode_stats(digits),
    )
    if stats is None:
        return jsonify({"error": f"No CBS data found for postcode {digits}"}), 404

    # Real sale price growth for the whole country and the city, to compare with the postcode
    stats = {
        **stats,
        "sale_prices": {
            "netherlands": sale_price_summary(NETHERLANDS),
            "municipality": (
                sale_price_summary(municipality_key(stats["municipality_code"]))
                if stats.get("municipality_code")
                else None
            ),
        },
    }
    return data_response(stats, "live")


# WOZ values change once a year and BAG rarely, so a day is plenty
APARTMENT_CACHE_SECONDS = 24 * 3600


# The WOZ-waardeloket isn't an official public API: keep our use of it modest
APARTMENT_LOOKUPS_PER_HOUR = VisitorLimit(max_requests=30, window_seconds=3600)


@mortgage_bp.route("/api/mortgage/apartment")
def apartment():
    wait_seconds = APARTMENT_LOOKUPS_PER_HOUR.check(visitor_id())
    if wait_seconds:
        response = jsonify({"error": "Too many lookups, try again later.", "code": "visitor_limit"})
        return response, 429, {"Retry-After": str(wait_seconds)}

    # Unlike the area lookup this needs the full postcode: "1062" alone matches many streets
    postcode = request.args.get("postcode", "").replace(" ", "").upper()
    number = request.args.get("number", "").strip()
    addition = request.args.get("addition", "").replace(" ", "").upper()

    digits, letters = postcode[:4], postcode[4:]
    if not (
        len(postcode) == 6
        and digits.isdigit()
        and 1000 <= int(digits) <= 9999
        and letters.isalpha()
        and letters.isascii()
    ):
        return jsonify({"error": "Enter a full Dutch postcode, e.g. 1062KT"}), 400
    if not (number.isdigit() and 1 <= int(number) <= 99999):
        return jsonify({"error": "'number' must be a house number between 1 and 99999"}), 400
    # A leading dash is how people often write it ("10-2"), so it's allowed and dropped later
    bare_addition = addition.lstrip("-")
    addition_is_valid = bare_addition == "" or (bare_addition.isalnum() and bare_addition.isascii())
    if len(addition) > 6 or not addition_is_valid:
        return jsonify({"error": "'addition' must be letters or digits, e.g. A or 2"}), 400

    try:
        payload = cached(
            f"apartment:{postcode}:{number}:{bare_addition}",
            APARTMENT_CACHE_SECONDS,
            lambda: get_apartment(postcode, int(number), bare_addition),
        )
    except (requests.RequestException, KeyError, ValueError):
        return jsonify({"error": "Could not load address data"}), 502

    if not payload["found"]:
        # The options let the user pick the right apartment, e.g. 611-2 instead of 611
        return (
            jsonify(
                {
                    "error": f"No address {postcode} {number}{addition}",
                    "options": payload["options"],
                }
            ),
            404,
        )
    return data_response(payload, "live")


def sale_price_summary(region_key):
    try:
        prices = cached(
            f"sale_prices:{region_key}",
            POSTCODE_CACHE_SECONDS,
            lambda: get_sale_prices(region_key),
        )
    except (requests.RequestException, KeyError, ValueError):
        # Postcode stats are still useful without the price comparison
        return None
    return summarize_prices(prices)
