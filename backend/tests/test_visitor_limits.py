from unittest.mock import patch

from app import app
from routes import dasha as dasha_api
from routes import mortgage as mortgage_api
from services import cache
from services.visitor_limits import DailyBudget, VisitorLimit


def test_visitor_limit_allows_up_to_the_maximum_then_says_how_long_to_wait():
    limit = VisitorLimit(max_requests=2, window_seconds=60)

    assert limit.check("visitor-a") == 0
    assert limit.check("visitor-a") == 0
    assert 0 < limit.check("visitor-a") <= 61
    # Another visitor has their own count
    assert limit.check("visitor-b") == 0


def test_daily_budget_stops_when_used_up():
    budget = DailyBudget(max_per_day=1)

    assert budget.take() is True
    assert budget.take() is False


def test_visitor_id_is_the_same_for_one_ip_and_never_the_ip_itself():
    with app.test_request_context(environ_base={"REMOTE_ADDR": "203.0.113.7"}):
        from services.visitor_limits import visitor_id

        first, second = visitor_id(), visitor_id()
    assert first == second
    assert "203.0.113.7" not in first


def test_proxy_header_from_caddy_decides_the_visitor():
    seen = []
    with patch.object(mortgage_api, "APARTMENT_LOOKUPS_PER_HOUR") as limit:
        limit.check.side_effect = lambda visitor: seen.append(visitor) or 0
        client = app.test_client()
        client.get(
            "/api/mortgage/apartment?postcode=x", headers={"X-Forwarded-For": "198.51.100.1"}
        )
        client.get(
            "/api/mortgage/apartment?postcode=x", headers={"X-Forwarded-For": "198.51.100.2"}
        )
    assert seen[0] != seen[1]


def test_dasha_answers_429_when_the_visitor_asked_too_much():
    with patch.object(dasha_api, "QUESTIONS_PER_HOUR", VisitorLimit(0, 3600)):
        response = app.test_client().post("/api/dasha/chat", json={"messages": []})

    assert response.status_code == 429
    assert response.get_json()["code"] == "visitor_limit"
    assert "Retry-After" in response.headers


def test_dasha_answers_429_when_todays_budget_is_used_up():
    with patch.object(dasha_api, "DAILY_BUDGET", DailyBudget(0)):
        response = app.test_client().post("/api/dasha/chat", json={"messages": []})

    assert response.status_code == 429
    assert response.get_json()["code"] == "daily_limit"


def test_woz_lookup_answers_429_after_too_many_lookups():
    with patch.object(mortgage_api, "APARTMENT_LOOKUPS_PER_HOUR", VisitorLimit(0, 3600)):
        response = app.test_client().get("/api/mortgage/apartment?postcode=1062KT&number=10")

    assert response.status_code == 429


def test_cache_drops_the_oldest_entries_above_its_ceiling():
    with patch.object(cache, "MAX_ENTRIES", 2), patch.dict(cache._store, clear=True):
        for key in ["a", "b", "c"]:
            cache.cached(key, 60, lambda: key)
        assert list(cache._store) == ["b", "c"]


def test_cache_returns_the_last_good_value_when_the_source_fails():
    def failing_fetch():
        raise ConnectionError("source is down")

    with patch.dict(cache._store, clear=True), patch.object(cache.time, "time") as clock:
        clock.return_value = 1000
        assert cache.cached("rates", 60, lambda: {"rate": 4.1}) == {"rate": 4.1}

        # An hour later the value is old, and the source fails
        clock.return_value = 1000 + 3600
        assert cache.cached("rates", 60, failing_fetch, stale_on_error=True) == {"rate": 4.1}


def test_cache_still_raises_without_a_last_good_value():
    def failing_fetch():
        raise ConnectionError("source is down")

    with patch.dict(cache._store, clear=True):
        try:
            cache.cached("rates", 60, failing_fetch, stale_on_error=True)
            raise AssertionError("expected the fetch error")
        except ConnectionError:
            pass
