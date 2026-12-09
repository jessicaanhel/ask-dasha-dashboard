import os

from flask import Flask
from flask_cors import CORS
from werkzeug.middleware.proxy_fix import ProxyFix

from routes import register_blueprints

app = Flask(__name__)

# Caddy sits in front and passes the visitor's IP in X-Forwarded-For; trust exactly that one hop,
# so the visitor limits see real visitors instead of Caddy
app.wsgi_app = ProxyFix(app.wsgi_app, x_for=1)

# The site and the API share one address, so browsers need no CORS. Only origins listed in
# ALLOWED_ORIGINS (comma separated) may call the API from another site; by default none may.
allowed_origins = [origin for origin in os.environ.get("ALLOWED_ORIGINS", "").split(",") if origin]
if allowed_origins:
    CORS(app, origins=allowed_origins, expose_headers=["X-Data-Source"])
register_blueprints(app)

if __name__ == "__main__":
    # 5001, so it can run next to the BrownBro backend on 5000
    app.run(debug=True, port=5001)
