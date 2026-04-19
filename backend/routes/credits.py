from flask import Blueprint, jsonify

credits_bp = Blueprint("credits", __name__)

CREDITS_DATA = {
    "app_name": "Quantum Quest",
    "description": (
        "Quantum Quest is an educational web app designed to teach the basics "
        "of quantum computing through quizzes, interactive games and accessible reading material."
    ),
    "creator": {
        "name": "Cillian Newcombe"
    },
    "technology": [
        "Python",
        "Flask",
        "SQLite",
        "React",
        "JavaScript"
    ],
    "games": [
        {
            "name": "Schrodin-Guess",
            "purpose": "Teaches superposition, probability weighting and measurement collapse."
        },
        {
            "name": "Entangle Match",
            "purpose": "Teaches entanglement and linked quantum states."
        },
        {
            "name": "Circuit Runner",
            "purpose": "Teaches quantum gates, sequencing and circuit logic."
        }
    ],
    "learning_sources": [
        {
            "name": "IBM Quantum Learning",
            "url": "https://www.ibm.com/quantum/learn"
        },
        {
            "name": "Quantum Country",
            "url": "https://quantum.country/"
        },
        {
            "name": "Qiskit Documentation",
            "url": "https://qiskit.org/"
        }
    ],
    "notes": [
        "All learning content is written in accessible British English.",
        "External sources remain the property of their respective publishers."
    ]
}


@credits_bp.route("/", methods=["GET"])
def get_credits():
    return jsonify(CREDITS_DATA)