from datetime import datetime, timedelta
from db.database import get_db

def update_streak(user_id):
    conn = get_db()
    cur = conn.cursor()

    cur.execute("SELECT streak, last_active FROM progress WHERE user_id=?", 
                (user_id,))
    row = cur.fetchone()

    today = datetime.utcnow().date()

    if not row["last_active"]:
        new_streak = 1
    else:
        last = datetime.fromisoformat(row["last_active"]).date()
        if last == today:
            new_streak = row["streak"]
        elif last == today - timedelta(days=1):
            new_streak = row["streak"] + 1
        else:
            new_streak = 1

    cur.execute("""
        UPDATE progress 
        SET streak=?, last_active=? 
        WHERE user_id=?
    """, (new_streak, today.isoformat(), user_id))

    conn.commit()
    conn.close()

    return new_streak