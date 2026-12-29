import os
import hmac
import json
import hashlib
import psycopg
from urllib.parse import parse_qsl
from flask import Flask, request, jsonify

app = Flask(__name__)
BOT_TOKEN = os.environ.get("BOT_TOKEN", "")
DATABASE_URL = os.environ.get("DATABASE_URL", "")

def verify_telegram_data(init_data):
    if not BOT_TOKEN or not init_data:
        return None
    data = dict(parse_qsl(init_data, keep_blank_values=True))
    received_hash = data.pop("hash", None)
    if not received_hash:
        return None
    check_string = "\n".join(
        f"{key}={value}" for key, value in sorted(data.items())
    )
    secret_key = hmac.new(
        b"WebAppData", BOT_TOKEN.encode(), hashlib.sha256
    ).digest()
    calculated_hash = hmac.new(
        secret_key, check_string.encode(), hashlib.sha256
    ).hexdigest()
    if not hmac.compare_digest(calculated_hash, received_hash):
        return None
    try:
        user = json.loads(data.get("user", "{}"))
        return user if user.get("id") else None
    except (ValueError, TypeError):
        return None

@app.route("/")
def home():
    return "MS STORE API is running"

@app.route("/api/me")
def my_balance():
    auth = request.headers.get("Authorization", "")
    if not auth.startswith("tma "):
        return jsonify({"error": "Unauthorized"}), 401
    user = verify_telegram_data(auth[4:])
    if not user:
        return jsonify({"error": "Invalid Telegram login"}), 401
    if not DATABASE_URL:
        return jsonify({"error": "Database not configured"}), 500
    try:
        with psycopg.connect(DATABASE_URL, connect_timeout=15) as db:
            row = db.execute(
                "SELECT usd, bdt FROM users WHERE user_id = %s",
                (user["id"],)
            ).fetchone()
        if row is None:
            return jsonify({"error": "User not found"}), 404
        return jsonify({
            "name": user.get("first_name", ""),
            "usd": float(row[0]),
            "bdt": float(row[1])
        })
    except psycopg.Error:
        app.logger.exception("PostgreSQL query failed")
        return jsonify({"error": "Database error"}), 500

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 10000)))
