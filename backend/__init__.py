from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager

from config import Config
from db.models import init_db


def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    CORS(app)
    JWTManager(app)

    init_db()

    from routes import register_blueprints
    register_blueprints(app)

    return app