import os

import anthropic
from flask import Blueprint, Response, jsonify, request, stream_with_context

from services.dasha import DashaInputError, DashaOfflineError, open_chat_stream
from services.visitor_limits import DailyBudget, VisitorLimit, visitor_id

dasha_bp = Blueprint("dasha", __name__)

# Every question costs money at Anthropic, so there are limits per visitor and for everyone
# together.
# The daily total can be raised on the server with DASHA_DAILY_LIMIT, without a code change.
QUESTIONS_PER_HOUR = VisitorLimit(max_requests=10, window_seconds=3600)
QUESTIONS_PER_DAY = VisitorLimit(max_requests=30, window_seconds=24 * 3600)
DAILY_BUDGET = DailyBudget(max_per_day=int(os.environ.get("DASHA_DAILY_LIMIT", "300")))

OFFLINE_MESSAGE = (
    "Dasha is offline: the backend has no Claude API key. "
    "Set ANTHROPIC_API_KEY and restart the backend."
)


@dasha_bp.route("/api/dasha/chat", methods=["POST"])
def chat():
    visitor = visitor_id()
    wait_seconds = QUESTIONS_PER_HOUR.check(visitor) or QUESTIONS_PER_DAY.check(visitor)
    if wait_seconds:
        response = jsonify(
            {"error": "Too many questions, try again later.", "code": "visitor_limit"}
        )
        return response, 429, {"Retry-After": str(wait_seconds)}
    if not DAILY_BUDGET.take():
        response = jsonify(
            {"error": "Dasha's questions for today are used up.", "code": "daily_limit"}
        )
        return response, 429

    body = request.get_json(silent=True) or {}

    try:
        stream, close = open_chat_stream(body.get("messages"), body.get("page"))
    except DashaInputError as error:
        return jsonify({"error": str(error)}), 400
    except (DashaOfflineError, anthropic.AuthenticationError):
        return jsonify({"error": OFFLINE_MESSAGE, "code": "no_api_key"}), 503
    except anthropic.RateLimitError:
        return jsonify({"error": "Dasha is busy (rate limited). Try again in a minute."}), 429
    except anthropic.APIStatusError as error:
        return jsonify({"error": f"Claude API error ({error.status_code})."}), 502
    except anthropic.APIConnectionError:
        return jsonify({"error": "Could not reach the Claude API."}), 502

    def generate():
        try:
            for text in stream.text_stream:
                yield text
            final = stream.get_final_message()
            if final.stop_reason == "refusal":
                yield "\n\n(I can't help with that one.)"
            elif final.stop_reason == "max_tokens":
                yield "\n\n(Answer cut off, it was too long.)"
        except anthropic.APIError:
            yield "\n\n(Connection to Claude was lost. Please try again.)"
        finally:
            close()

    # Plain text chunks; the frontend appends them as they arrive
    return Response(
        stream_with_context(generate()),
        mimetype="text/plain; charset=utf-8",
        headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
    )
