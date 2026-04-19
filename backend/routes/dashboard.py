from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from services.user_progress import ensure_user_progress, get_user_progress

dashboard_bp = Blueprint("dashboard", __name__)


@dashboard_bp.route("/me", methods=["GET"])
@jwt_required()
def get_dashboard():
    user_id = get_jwt_identity()

    ensure_user_progress(user_id)
    progress = get_user_progress(user_id)

    xp = progress["xp"]
    level = progress["level"]
    streak = progress["streak"]

    next_level_xp = level * 100
    current_level_floor = (level - 1) * 100
    progress_in_level = xp - current_level_floor
    progress_span = next_level_xp - current_level_floor

    return jsonify(
        {
            "xp": xp,
            "level": level,
            "streak": streak,
            "xp_into_level": progress_in_level,
            "xp_needed_for_next_level": progress_span,
        }
    )