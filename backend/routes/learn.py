from flask import Blueprint, jsonify

learn_bp = Blueprint("learn", __name__)

TOPICS = [
    {
        "id": "qubits",
        "title": "Qubits",
        "summary": "The basic unit of quantum information.",
        "content": [
            "A classical bit can only be 0 or 1. A qubit is different because it can represent quantum information in a richer way.",
            "Qubits are the building blocks of quantum computers, just as bits are the building blocks of classical computers.",
            "A qubit can be prepared, changed with quantum gates, and measured to produce a classical result."
        ],
        "why_it_matters": "Without qubits, there is no quantum computing.",
        "sources": [
            {
                "label": "IBM Quantum Learning",
                "url": "https://www.ibm.com/quantum/learn"
            },
            {
                "label": "Quantum Country",
                "url": "https://quantum.country/"
            }
        ]
    },
    {
        "id": "superposition",
        "title": "Superposition",
        "summary": "A qubit can exist in a combination of possible outcomes before measurement.",
        "content": [
            "Superposition does not simply mean 'both at once' in a vague sense. It means the quantum state contains multiple possible outcomes with different weights.",
            "When you measure a qubit, you do not reveal a hidden classical answer. You get one result from the possible outcomes described by the state.",
            "This is why probability is so important in quantum computing."
        ],
        "why_it_matters": "Superposition is one of the main reasons quantum systems behave differently from classical systems.",
        "sources": [
            {
                "label": "IBM Quantum Learning",
                "url": "https://www.ibm.com/quantum/learn"
            },
            {
                "label": "Quantum Country",
                "url": "https://quantum.country/"
            }
        ]
    },
    {
        "id": "measurement",
        "title": "Measurement",
        "summary": "Measurement turns a quantum state into a definite classical outcome.",
        "content": [
            "Before measurement, a qubit may be in a superposition of outcomes.",
            "After measurement, you observe one definite result, such as 0 or 1.",
            "Because measurement changes what can be observed, it is a central idea in both quantum theory and quantum programming."
        ],
        "why_it_matters": "Quantum algorithms must be designed around what can be measured at the end.",
        "sources": [
            {
                "label": "IBM Quantum Learning",
                "url": "https://www.ibm.com/quantum/learn"
            }
        ]
    },
    {
        "id": "entanglement",
        "title": "Entanglement",
        "summary": "Some qubits can become linked in a way that has no simple classical equivalent.",
        "content": [
            "Entanglement means the state of two or more qubits must be described together, not separately.",
            "Measuring one entangled qubit changes what can be said about the other.",
            "This does not mean messages travel instantly, but it does mean the system shows unusually strong correlations."
        ],
        "why_it_matters": "Entanglement is used in many quantum algorithms and communication ideas.",
        "sources": [
            {
                "label": "IBM Quantum Learning",
                "url": "https://www.ibm.com/quantum/learn"
            },
            {
                "label": "Quantum Country",
                "url": "https://quantum.country/"
            }
        ]
    },
    {
        "id": "gates",
        "title": "Quantum Gates",
        "summary": "Quantum gates are operations that change qubit states.",
        "content": [
            "A quantum gate is like an instruction applied to one or more qubits.",
            "Some gates create superposition, some flip states, and some change phase relationships.",
            "By combining gates, we build quantum circuits that perform useful tasks."
        ],
        "why_it_matters": "Gates are the practical language of quantum programming.",
        "sources": [
            {
                "label": "IBM Quantum Learning",
                "url": "https://www.ibm.com/quantum/learn"
            }
        ]
    },
    {
        "id": "circuits",
        "title": "Quantum Circuits",
        "summary": "A quantum circuit is a sequence of gates followed by measurement.",
        "content": [
            "A circuit begins with qubits in a starting state.",
            "Gates are applied in order, and the order matters.",
            "At the end, measurement gives classical outputs that we can read."
        ],
        "why_it_matters": "Quantum circuits are how quantum algorithms are represented and run.",
        "sources": [
            {
                "label": "IBM Quantum Learning",
                "url": "https://www.ibm.com/quantum/learn"
            }
        ]
    }
]


@learn_bp.route("/topics", methods=["GET"])
def get_topics():
    return jsonify(
        [
            {
                "id": topic["id"],
                "title": topic["title"],
                "summary": topic["summary"],
            }
            for topic in TOPICS
        ]
    )


@learn_bp.route("/topics/<topic_id>", methods=["GET"])
def get_topic(topic_id):
    topic = next((topic for topic in TOPICS if topic["id"] == topic_id), None)

    if not topic:
        return jsonify({"error": "Topic not found"}), 404

    return jsonify(topic)