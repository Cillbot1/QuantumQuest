from werkzeug.security import generate_password_hash, check_password_hash
from db.database import get_db


def create_user(username, password):
    conn = get_db()
    cur = conn.cursor()

    hashed = generate_password_hash(password)

    cur.execute(
        "INSERT INTO users (username, password) VALUES (?, ?)",
        (username, hashed)
    )

    user_id = cur.lastrowid

    cur.execute(
        "INSERT INTO progress (user_id) VALUES (?)",
        (user_id,)
    )

    conn.commit()
    conn.close()


def authenticate_user(username, password):
    conn = get_db()
    cur = conn.cursor()

    cur.execute(
        "SELECT * FROM users WHERE username = ?",
        (username,)
    )
    user = cur.fetchone()
    conn.close()

    if user and check_password_hash(user["password"], password):
        return user

    return None