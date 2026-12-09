import time

_store = {}

# On a public site every new address adds an entry, so the cache needs a ceiling.
# Above it, the oldest entries are dropped first.
MAX_ENTRIES = 5000


def cached(key, ttl_seconds, fetch_fn, stale_on_error=False):
    """
    The value for `key`, fetched again once it's older than `ttl_seconds`.
    With stale_on_error, a failed fetch returns the last good value instead of raising, as long as
    there is one (it has to carry its own date, so the page can say how old it is).
    """
    now = time.time()
    entry = _store.get(key)
    if entry and now - entry["time"] < ttl_seconds:
        return entry["value"]
    try:
        value = fetch_fn()
    except Exception:
        if stale_on_error and entry:
            return entry["value"]
        raise
    _store[key] = {"time": now, "value": value}
    _drop_oldest_over_limit()
    return value


def _drop_oldest_over_limit():
    excess = len(_store) - MAX_ENTRIES
    if excess <= 0:
        return
    oldest_first = sorted(_store, key=lambda key: _store[key]["time"])
    for key in oldest_first[:excess]:
        _store.pop(key, None)
