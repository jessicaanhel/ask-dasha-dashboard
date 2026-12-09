from routes.dasha import dasha_bp
from routes.mortgage import mortgage_bp

BLUEPRINTS = [
    mortgage_bp,
    dasha_bp,
]


def register_blueprints(app):
    for blueprint in BLUEPRINTS:
        app.register_blueprint(blueprint)
