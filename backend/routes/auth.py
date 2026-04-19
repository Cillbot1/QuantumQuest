from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token
from services.auth_service import create_user, authenticate_user
import sqlite3

auth_bp = Blueprint("auth", __name__)


@auth_bp.route("/register", methods=["POST"])
def register():
    data = request.get_json()

    username = (data.get("username") or "").strip()
    password = data.get("password") or ""

    if not username or not password:
        return jsonify({"error": "Username and password are required"}), 400

    try:
        create_user(username, password)
        return jsonify({"message": "User created"}), 201

    except sqlite3.IntegrityError:
        return jsonify({"error": "Username already exists"}), 400

    except Exception as exc:
        return jsonify({"error": f"Registration failed: {str(exc)}"}), 500


@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json()

    username = (data.get("username") or "").strip()
    password = data.get("password") or ""

    if not username or not password:
        return jsonify({"error": "Username and password are required"}), 400

    user = authenticate_user(username, password)

    if not user:
        return jsonify({"error": "Invalid credentials"}), 401

    token = create_access_token(identity=str(user["id"]))

    return jsonify({
        "access_token": token,
        "username": user["username"]
    }), 200