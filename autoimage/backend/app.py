"""Auto Image backend: serves the frontend folder and the /api/* routes used by frontend/main.js.

Run:  python app.py   (from this folder)  ->  http://127.0.0.1:5000
"""
import json
import re
import time
from pathlib import Path

from flask import Flask, jsonify, request, send_from_directory

BASE = Path(__file__).resolve().parent
FRONTEND = BASE.parent / "frontend"
DATA = BASE / "data"
MESSAGES = DATA / "messages.jsonl"

# The frontend folder is served from the site root, so "assets/..." and "styles.css" keep working.
app = Flask(__name__, static_folder=str(FRONTEND), static_url_path="")


def load(name):
    return json.loads((DATA / name).read_text(encoding="utf-8"))


@app.get("/")
def home():
    return send_from_directory(FRONTEND, "index.html")


@app.get("/api/business")
def business():
    return jsonify(load("business.json"))


@app.get("/api/services")
def services():
    return jsonify(load("services.json"))


@app.get("/api/gallery")
def gallery():
    # Empty list: the frontend uses its curated photo layout (see GALLERY in frontend/main.js)
    return jsonify([])


@app.post("/api/contact")
def contact():
    data = request.get_json(silent=True) or {}
    if data.get("website"):  # honeypot field: bots fill it, people don't
        return jsonify(ok=True)

    field = lambda k, n: str(data.get(k, "")).strip()[:n]
    name, email, phone = field("name", 100), field("email", 120), field("phone", 40)
    service, message = field("service", 80), field("message", 2000)

    errors = {}
    if len(name) < 2:
        errors["name"] = "Please enter your name."
    if email and not re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", email):
        errors["email"] = "Enter a valid email."
    if not email and not phone:
        errors["contact"] = "Add an email or phone so we can reply."
    if len(message) < 5:
        errors["message"] = "Tell us your vehicle and what you want done."
    if errors:
        return jsonify(ok=False, errors=errors), 400

    entry = {"time": time.strftime("%Y-%m-%d %H:%M:%S"), "name": name, "email": email,
             "phone": phone, "service": service, "message": message}
    with MESSAGES.open("a", encoding="utf-8") as f:
        f.write(json.dumps(entry, ensure_ascii=False) + "\n")
    return jsonify(ok=True)


if __name__ == "__main__":
    app.run(debug=True)
