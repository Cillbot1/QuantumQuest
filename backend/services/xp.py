from db.database import get_db

def calculate_xp(score, total):
    percentage = score / total

    if percentage == 1:
        return 50
    elif percentage >= 0.7:
        return 30
    elif percentage >= 0.6:
        return 20
    else:
        return 5


def add_xp(user_id, amount):
    conn = get_db()
    cur = conn.cursor()

    cur.execute(
        "UPDATE progress SET xp = xp + ? WHERE user_id=?",
        (amount, user_id)
    )

    cur.execute("SELECT xp FROM progress WHERE user_id=?", (user_id,))
    new_total = cur.fetchone()["xp"]

    conn.commit()
    conn.close()

    return new_total