"""
Facts and WOZ history for one specific home (one address).

- Address lookup: PDOK Locatieserver (open data)
- Living area and build year: BAG, the Dutch register of buildings, via PDOK (open data)
- WOZ value per year: the same public data the WOZ-waardeloket website shows (Kadaster).
  This is not an official public API, so results are cached and requests kept low.
"""

from concurrent.futures import ThreadPoolExecutor

import requests

from scrapers.cbs_postcode import yearly_growth_pct

ADDRESS_URL = "https://api.pdok.nl/bzk/locatieserver/search/v3_1/free"
UNIT_URL = "https://api.pdok.nl/kadaster/bag/ogc/v2/collections/verblijfsobject/items"
WOZ_URL = "https://api.kadaster.nl/lvwoz/wozwaardeloket-api/v1/wozwaarde/nummeraanduiding/{id}"


def house_label(number, addition):
    """How BAG writes a house number: 10, 10A (letter) or 10-2 (addition)."""
    addition = addition.strip().upper().lstrip("-")
    if not addition:
        return str(number)
    # A single letter is a "huisletter" and is glued to the number; anything else gets a dash
    if len(addition) == 1 and addition.isalpha():
        return f"{number}{addition}"
    return f"{number}-{addition}"


def addresses_with_number(postcode, number):
    """Every BAG address with this postcode and house number, e.g. 611-1A, 611-2, 611-H."""
    response = requests.get(
        ADDRESS_URL,
        params={
            "q": f"postcode:{postcode} AND huisnummer:{number}",
            "fq": "type:adres",
            "rows": 100,
            "fl": "weergavenaam,huis_nlt,straatnaam,woonplaatsnaam,"
            "nummeraanduiding_id,adresseerbaarobject_id",
        },
        timeout=10,
    )
    response.raise_for_status()
    return response.json()["response"]["docs"]


def pick_address(addresses, number, addition):
    wanted = house_label(number, addition)
    for address in addresses:
        if address.get("huis_nlt", "").upper() == wanted:
            return address

    # A letter can also be an addition with a dash (611-H), so try again without the dashes
    wanted_without_dash = wanted.replace("-", "")
    for address in addresses:
        if address.get("huis_nlt", "").upper().replace("-", "") == wanted_without_dash:
            return address
    return None


def fetch_unit(unit_id):
    """Living area (m²), use and build year from BAG. Missing values are None."""
    response = requests.get(UNIT_URL, params={"identificatie": unit_id, "f": "json"}, timeout=10)
    response.raise_for_status()
    features = response.json().get("features", [])
    if not features:
        return {"area_m2": None, "usage": None, "build_year": None}
    unit = features[0]["properties"]

    # The build year lives on the building ("pand"), not on the apartment itself
    build_year = None
    building_links = unit.get("pand.href") or []
    if building_links:
        try:
            building = requests.get(building_links[0], params={"f": "json"}, timeout=10)
            building.raise_for_status()
            build_year = building.json()["properties"].get("bouwjaar")
        except (requests.RequestException, ValueError, KeyError):
            pass

    return {
        "area_m2": unit.get("oppervlakte"),
        "usage": unit.get("gebruiksdoel"),
        "build_year": build_year,
    }


def fetch_woz_history(address_id):
    """WOZ value per year, oldest first. Empty list when the WOZ desk has nothing."""
    try:
        response = requests.get(WOZ_URL.format(id=address_id), timeout=15)
        if response.status_code == 404:
            return []
        response.raise_for_status()
        values = response.json().get("wozWaarden", [])
    except (requests.RequestException, ValueError):
        return []
    return parse_woz_values(values)


def parse_woz_values(values):
    # "peildatum" is the valuation date: the 1 Jan 2025 value is the one on the 2026 tax letter
    history = [
        {"year": int(item["peildatum"][:4]), "woz": item["vastgesteldeWaarde"]}
        for item in values
        if item.get("peildatum") and item.get("vastgesteldeWaarde")
    ]
    return sorted(history, key=lambda item: item["year"])


def woz_growth(history, build_year):
    """Average yearly growth of this home's WOZ value."""
    # Before a home is finished the WOZ value is mostly the land, which makes growth look huge
    if build_year:
        history = [item for item in history if item["year"] >= build_year]
    if len(history) < 2:
        return None
    first, last = history[0], history[-1]
    return {
        "from_year": first["year"],
        "to_year": last["year"],
        "avg_yearly_pct": yearly_growth_pct(
            first["woz"], last["woz"], last["year"] - first["year"]
        ),
        "last_year_pct": yearly_growth_pct(history[-2]["woz"], last["woz"], 1),
    }


def get_apartment(postcode, number, addition=""):
    """
    Facts and WOZ history for one address.
    When the exact address doesn't exist, returns {"found": False, "options": [...]}
    with the house numbers that do exist (often an apartment needs an addition like -2).
    """
    addresses = addresses_with_number(postcode, number)
    address = pick_address(addresses, number, addition)
    if address is None:
        return {"found": False, "options": sorted(item["huis_nlt"] for item in addresses)}

    with ThreadPoolExecutor(max_workers=2) as pool:
        unit_future = pool.submit(fetch_unit, address["adresseerbaarobject_id"])
        woz_future = pool.submit(fetch_woz_history, address["nummeraanduiding_id"])
        unit = unit_future.result()
        woz_history = woz_future.result()

    latest = woz_history[-1] if woz_history else None
    woz_per_m2 = round(latest["woz"] / unit["area_m2"]) if latest and unit["area_m2"] else None

    return {
        "found": True,
        "address": address["weergavenaam"],
        "street": address.get("straatnaam"),
        "place": address.get("woonplaatsnaam"),
        **unit,
        "woz_history": woz_history,
        "latest_woz": latest,
        "woz_per_m2": woz_per_m2,
        "growth": woz_growth(woz_history, unit["build_year"]),
        "source": "BAG via PDOK (open data), WOZ values from WOZ-waardeloket (Kadaster)",
    }


if __name__ == "__main__":
    import json

    print(json.dumps(get_apartment("1062KT", 10), indent=2))
