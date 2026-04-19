from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from services.quiz_engine import get_questions_for_level
from services.user_progress import award_activity
from services.progression import can_access, handle_level_completion

quiz_bp = Blueprint("quiz", __name__)


@quiz_bp.route("/start/<int:level>", methods=["GET"])
@jwt_required()
def start_quiz(level):
    user_id = get_jwt_identity()

    if not can_access(int(user_id), level):
        return jsonify({"error": "Level locked"}), 403

    questions = get_questions_for_level(level)

    return jsonify({
        "level": level,
        "questions": questions
    })


@quiz_bp.route("/submit", methods=["POST"])
@jwt_required()
def submit_quiz():
    user_id = int(get_jwt_identity())
    data = request.json

    level = data["level"]
    answers = data["answers"]

    if not can_access(user_id, level):
        return jsonify({"error": "Level locked"}), 403

    questions = get_questions_for_level(level)

    score = 0
    for i, question in enumerate(questions):
        if i < len(answers) and answers[i] == question["answer"]:
            score += 1

    total = len(questions)
    passed = score >= total * 0.6

    if score == total:
        xp_amount = 50
    elif score / total >= 0.7:
        xp_amount = 30
    elif passed:
        xp_amount = 20
    else:
        xp_amount = 5

    stats = award_activity(user_id, xp_amount)
    handle_level_completion(user_id, level, passed)

    return jsonify({
        "score": score,
        "total": total,
        "passed": passed,
        "xp_earned": xp_amount,
        "xp_total": stats["xp"],
        "level": stats["level"],
        "streak": stats["streak"]
    })