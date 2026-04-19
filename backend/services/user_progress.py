from datetime import datetime, timedelta
from db.database import get_db


def get_user_progress(user_id: int):
    conn = get_db()
    cur = conn.cursor()

    cur.execute(
        """
        SELECT xp, level, streak, last_active
        FROM progress
        WHERE user_id = ?
        """,
        (user_id,),
    )
    row = cur.fetchone()
    conn.close()
    return row


def ensure_user_progress(user_id: int):
    conn = get_db()
    cur = conn.cursor()

    cur.execute(
        "SELECT id FROM progress WHERE user_id = ?",
        (user_id,),
    )
    existing = cur.fetchone()

    if not existing:
        cur.execute(
            """
            INSERT INTO progress (user_id, xp, level, streak, last_active)
            VALUES (?, 0, 1, 0, NULL)
            """,
            (user_id,),
        )
        conn.commit()

    conn.close()


def calculate_level_from_xp(xp: int) -> int:
    level = 1
    threshold = 100

    while xp >= threshold:
        level += 1
        threshold += 100

    return level


def add_xp(user_id: int, amount: int):
    ensure_user_progress(user_id)

    conn = get_db()
    cur = conn.cursor()

    cur.execute(
        "SELECT xp FROM progress WHERE user_id = ?",
        (user_id,),
    )
    row = cur.fetchone()
    current_xp = row["xp"]

    new_xp = current_xp + amount
    new_level = calculate_level_from_xp(new_xp)

    cur.execute(
        """
        UPDATE progress
        SET xp = ?, level = ?
        WHERE user_id = ?
        """,
        (new_xp, new_level, user_id),
    )

    conn.commit()
    conn.close()

    return {"xp": new_xp, "level": new_level}


def update_daily_streak(user_id: int):
    ensure_user_progress(user_id)

    conn = get_db()
    cur = conn.cursor()

    cur.execute(
        """
        SELECT streak, last_active
        FROM progress
        WHERE user_id = ?
        """,
        (user_id,),
    )
    row = cur.fetchone()

    today = datetime.utcnow().date()
    current_streak = row["streak"]
    last_active = row["last_active"]

    if last_active is None:
        new_streak = 1
    else:
        last_date = datetime.fromisoformat(last_active).date()

        if last_date == today:
            new_streak = current_streak
        elif last_date == today - timedelta(days=1):
            new_streak = current_streak + 1
        else:
            new_streak = 1

    cur.execute(
        """
        UPDATE progress
        SET streak = ?, last_active = ?
        WHERE user_id = ?
        """,
        (new_streak, today.isoformat(), user_id),
    )

    conn.commit()
    conn.close()

    return new_streak


def award_activity(user_id: int, xp_amount: int):
    xp_data = add_xp(user_id, xp_amount)
    streak = update_daily_streak(user_id)

    return {
        "xp": xp_data["xp"],
        "level": xp_data["level"],
        "streak": streak,
    }