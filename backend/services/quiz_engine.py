import random
DEV_BYPASS = True

QUIZ_DATA = {
    1: {
        "title": "Introduction to Qubits",
        "questions": [
            {
                "question": "What is a qubit?",
                "options": ["A classical bit", "A quantum bit", "A file format", "A transistor"],
                "answer": 1
            },
            {
                "question": "A qubit can exist in:",
                "options": ["Only 0", "Only 1", "Both 0 and 1", "Neither"],
                "answer": 2
            }
        ]
    },

    2: {
        "title": "Superposition",
        "questions": [
            {
                "question": "Superposition allows a qubit to:",
                "options": ["Duplicate", "Be in multiple states", "Crash", "Store images"],
                "answer": 1
            },
            {
                "question": "Measurement causes:",
                "options": ["Expansion", "Collapse", "Multiplication", "Freezing"],
                "answer": 1
            }
        ]
    },

    3: {
        "title": "Measurement",
        "questions": [
            {
                "question": "Observing a qubit does what?",
                "options": ["Deletes it", "Clones it", "Collapses state", "Encrypts it"],
                "answer": 2
            }
        ]
    },

    4: {
        "title": "Entanglement",
        "questions": [
            {
                "question": "Entangled particles are:",
                "options": ["Independent", "Linked", "Broken", "Static"],
                "answer": 1
            }
        ]
    },

    5: { "cumulative": True },

    6: {
        "title": "Quantum Gates",
        "questions": [
            {
                "question": "Hadamard gate creates:",
                "options": ["Deletion", "Superposition", "Error", "Delay"],
                "answer": 1
            }
        ]
    },

    7: {
        "title": "Quantum Circuits",
        "questions": [
            {
                "question": "A circuit consists of:",
                "options": ["Files", "Gates", "Pixels", "Servers"],
                "answer": 1
            }
        ]
    },

    8: {
        "title": "Quantum Advantage",
        "questions": [
            {
                "question": "Quantum advantage means:",
                "options": ["Slower computing", "No benefit", "Faster for some problems", "Larger files"],
                "answer": 2
            }
        ]
    },

    9: {
        "title": "Noise & Decoherence",
        "questions": [
            {
                "question": "Decoherence causes:",
                "options": ["More power", "State loss", "Speed boost", "Duplication"],
                "answer": 1
            }
        ]
    },

    10: { "cumulative": True }
}

def get_questions_for_level(level):
    data = QUIZ_DATA[level]

    if data.get("cumulative"):
        questions = []
        for lvl in QUIZ_DATA:
            if lvl < level and "questions" in QUIZ_DATA[lvl]:
                questions.extend(QUIZ_DATA[lvl]["questions"])
        return questions[:8]

    return data["questions"]