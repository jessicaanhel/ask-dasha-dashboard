import pytest

from app import app
from scrapers.apartment import house_label, parse_woz_values, pick_address, woz_growth


def test_house_label_matches_how_bag_writes_numbers():
    assert house_label(10, "") == "10"
    # A single letter is glued to the number, anything else gets a dash
    assert house_label(10, "a") == "10A"
    assert house_label(10, "2") == "10-2"
    assert house_label(10, "-1a") == "10-1A"


def test_pick_address_finds_letters_written_with_a_dash():
    addresses = [{"huis_nlt": "611-2"}, {"huis_nlt": "611-H"}, {"huis_nlt": "611A"}]

    assert pick_address(addresses, 611, "2") == {"huis_nlt": "611-2"}
    assert pick_address(addresses, 611, "a") == {"huis_nlt": "611A"}
    assert pick_address(addresses, 611, "h") == {"huis_nlt": "611-H"}
    assert pick_address(addresses, 611, "") is None


def test_woz_values_are_sorted_by_valuation_year():
    values = [
        {"peildatum": "2025-01-01", "vastgesteldeWaarde": 659000},
        {"peildatum": "2023-01-01", "vastgesteldeWaarde": 553000},
        {"peildatum": "2024-01-01", "vastgesteldeWaarde": None},
        {"vastgesteldeWaarde": 100000},
    ]

    assert parse_woz_values(values) == [
        {"year": 2023, "woz": 553000},
        {"year": 2025, "woz": 659000},
    ]


def test_woz_growth_ignores_years_before_the_home_was_built():
    history = [
        {"year": 2014, "woz": 150000},  # only the land
        {"year": 2015, "woz": 200000},
        {"year": 2017, "woz": 242000},
    ]

    growth = woz_growth(history, build_year=2015)

    assert growth["from_year"] == 2015
    assert growth["avg_yearly_pct"] == 10.0
    assert woz_growth(history[:1], build_year=None) is None
    assert woz_growth(history, build_year=2017) is None


@pytest.mark.parametrize(
    "query",
    [
        "postcode=1062&number=10",  # only 4 digits
        "postcode=0999KT&number=10",
        "postcode=1062K1&number=10",
        "postcode=1062KT&number=",
        "postcode=1062KT&number=0",
        "postcode=1062KT&number=abc",
        "postcode=1062KT&number=10&addition=a!",
        "postcode=1062KT&number=10&addition=ABCDEFG",
    ],
)
def test_apartment_api_rejects_bad_input(query):
    # Validated before any request to PDOK or the WOZ desk is made
    response = app.test_client().get(f"/api/mortgage/apartment?{query}")
    assert response.status_code == 400
