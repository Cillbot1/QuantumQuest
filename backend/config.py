import os

class Config:
    SECRET_KEY = "change-this-in-production"
    JWT_SECRET_KEY = "jwt-secret-change-this"
    DATABASE = os.path.join(os.path.dirname(__file__), "db", "db.sqlite")