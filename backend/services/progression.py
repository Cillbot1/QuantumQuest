from db.database import get_db
from services.quiz_engine import DEV_BYPASS

PASS_THRESHOLD = 0.6


def can_access(user_id: int, requested_level: int) -> bool:
    if DEV_BYPASS:
        return True

    conn = get_db()
    cur = conn.cursor()

    cur.execute(
        "SELECT level FROM progress WHERE user_id = ?",
        (user_id,),
    )
    row = cur.fetchone()
    conn.close()

    if not row:
        return requested_level == 1

    return requested_level <= row["level"]


def handle_level_completion(user_id: int, level: int, passed: bool):
    if not passed:
        return

    conn = get_db()
    cur = conn.cursor()

    cur.execute(
        "SELECT level FROM progress WHERE user_id = ?",
        (user_id,),
    )
    row = cur.fetchone()

    current_level = row["level"]

    if level == current_level and current_level < 10:
        cur.execute(
            "UPDATE progress SET level = level + 1 WHERE user_id = ?",
            (user_id,),
        )

    conn.commit()
    conn.close()