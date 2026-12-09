"""
Limits per visitor, so one person or bot can't run up the Claude bill or get the WOZ lookups
blocked.

Privacy: a visitor is known only by a hash of their IP address with a secret that changes every
day. The hash can't be turned back into the IP, it is kept only in memory, and it means something
else tomorrow. Nothing is written to disk.
"""

import hashlib
import secrets
import threading
import time
from collections import deque
from datetime import date

from flask import request

_salt_lock = threading.Lock()
_salt = {"day": None, "value": b""}


def _daily_salt():
    today = date.today()
    with _salt_lock:
        if _salt["day"] != today:
            _salt["day"] = today
            _salt["value"] = secrets.token_bytes(32)
        return _salt["value"]


def visitor_id():
    """Today's anonymous id for the visitor making this request."""
    # Behind Caddy, remote_addr is the visitor's IP thanks to ProxyFix in app.py
    ip = (request.remote_addr or "unknown").encode()
    return hashlib.sha256(_daily_salt() + ip).hexdigest()[:32]


class VisitorLimit:
    """At most `max_requests` per visitor in any `window_seconds`."""

    def __init__(self, max_requests, window_seconds):
        self.max_requests = max_requests
        self.window_seconds = window_seconds
        self._requests = {}
        self._lock = threading.Lock()

    def check(self, visitor):
        """
        Counts this request if it's allowed. Returns 0 when allowed, otherwise the number of
        seconds until the visitor may try again.
        """
        now = time.time()
        with self._lock:
            times = self._requests.setdefault(visitor, deque())
            while times and now - times[0] >= self.window_seconds:
                times.popleft()
            if len(times) >= self.max_requests:
                # With a limit of 0 there's no earlier request to wait for, so wait a full window
                oldest = times[0] if times else now
                return int(self.window_seconds - (now - oldest)) + 1
            times.append(now)
            self._forget_idle_visitors(now)
            return 0

    def _forget_idle_visitors(self, now):
        # Keeps memory small: visitors with nothing left in their window are removed
        if len(self._requests) < 1000:
            return
        idle = [
            visitor
            for visitor, times in self._requests.items()
            if not times or now - times[-1] >= self.window_seconds
        ]
        for visitor in idle:
            del self._requests[visitor]


class DailyBudget:
    """At most `max_per_day` requests for everyone together; resets at midnight (server time)."""

    def __init__(self, max_per_day):
        self.max_per_day = max_per_day
        self._day = None
        self._used = 0
        self._lock = threading.Lock()

    def take(self):
        """Counts one request; False when today's budget is used up."""
        with self._lock:
            today = date.today()
            if self._day != today:
                self._day, self._used = today, 0
            if self._used >= self.max_per_day:
                return False
            self._used += 1
            return True
