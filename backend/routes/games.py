from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
import random
from services.user_progress import award_activity

games_bp = Blueprint("games", __name__)


@games_bp.route("/schrodin/start", methods=["POST"])
@jwt_required()
def schrodin_start():
    a = random.randint(10, 60)
    b = random.randint(10, 60)
    c = max(1, 100 - a - b)

    total = a + b + c
    probabilities = {
        "A": round((a / total) * 100),
        "B": round((b / total) * 100),
        "C": round((c / total) * 100),
    }

    return jsonify({"probabilities": probabilities})


@games_bp.route("/schrodin/submit", methods=["POST"])
@jwt_required()
def schrodin_submit():
    user_id = get_jwt_identity()
    data = request.json

    guess = data["guess"]
    probabilities = data["probabilities"]

    cups = list(probabilities.keys())
    weights = list(probabilities.values())
    result = random.choices(cups, weights=weights, k=1)[0]

    correct = guess == result
    xp_amount = 25 if correct else 5
    stats = award_activity(int(user_id), xp_amount)

    return jsonify({
        "result": result,
        "correct": correct,
        "xp_earned": xp_amount,
        "xp_total": stats["xp"],
        "level": stats["level"],
        "streak": stats["streak"],
    })


@games_bp.route("/entangle/start", methods=["POST"])
@jwt_required()
def entangle_start():
    state = random.choice(["0", "1"])
    return jsonify({
        "particle_A": "Unknown",
        "particle_B": "Unknown",
        "entangled_state": state,
    })


@games_bp.route("/entangle/submit", methods=["POST"])
@jwt_required()
def entangle_submit():
    user_id = get_jwt_identity()
    data = request.json

    guess_a = data["guess_A"]
    guess_b = data["guess_B"]
    entangled_state = data["entangled_state"]

    correct = guess_a == entangled_state and guess_b == entangled_state
    xp_amount = 30 if correct else 10
    stats = award_activity(int(user_id), xp_amount)

    return jsonify({
        "correct": correct,
        "xp_earned": xp_amount,
        "xp_total": stats["xp"],
        "level": stats["level"],
        "streak": stats["streak"],
    })


VALID_SEQUENCE = ["H", "X", "MEASURE"]


@games_bp.route("/circuit/start", methods=["POST"])
@jwt_required()
def circuit_start():
    return jsonify({
        "goal": "Create superposition, then flip the qubit, then measure it.",
        "available_gates": ["H", "X", "Z", "MEASURE"],
    })


@games_bp.route("/circuit/submit", methods=["POST"])
@jwt_required()
def circuit_submit():
    user_id = get_jwt_identity()
    data = request.json

    sequence = data["sequence"]
    correct = sequence == VALID_SEQUENCE

    xp_amount = 40 if correct else 10
    stats = award_activity(int(user_id), xp_amount)

    return jsonify({
        "correct": correct,
        "expected": VALID_SEQUENCE,
        "xp_earned": xp_amount,
        "xp_total": stats["xp"],
        "level": stats["level"],
        "streak": stats["streak"],
    })