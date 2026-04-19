from routes.auth import auth_bp
from routes.dashboard import dashboard_bp
from routes.quiz import quiz_bp
from routes.games import games_bp
from routes.learn import learn_bp
from routes.credits import credits_bp


def register_blueprints(app):
    app.register_blueprint(auth_bp, url_prefix="/api/auth")
    app.register_blueprint(dashboard_bp, url_prefix="/api/dashboard")
    app.register_blueprint(quiz_bp, url_prefix="/api/quiz")
    app.register_blueprint(games_bp, url_prefix="/api/games")
    app.register_blueprint(learn_bp, url_prefix="/api/learn")
    app.register_blueprint(credits_bp, url_prefix="/api/credits")