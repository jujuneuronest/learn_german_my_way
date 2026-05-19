import json
import os
import tempfile
import traceback

from flask import Flask, request, jsonify
from flask_cors import CORS
from vosk import Model, KaldiRecognizer
from werkzeug.security import generate_password_hash, check_password_hash
import wave
import io

MODEL_PATH = os.path.expanduser("~/vosk-model-de-tuda-0.6-900k")
if not os.path.exists(MODEL_PATH):
    raise RuntimeError(f"Model not found at {MODEL_PATH}")

model = Model(MODEL_PATH)
app = Flask(__name__)
CORS(app)

# ---------- Configuration ----------
ADMIN_USERNAME = "Juni"
PROFILES_DIR = os.path.join(os.path.dirname(__file__), "profiles")
os.makedirs(PROFILES_DIR, exist_ok=True)

JOURNEY_FILE = os.path.join(PROFILES_DIR, "journey_configs.json")

# ---------- Default journey configs for all levels ----------
def _make_default_configs():
    """Build a dictionary of journey configs for A1–C1."""
    configs = {}
    for level in ("A1", "A2", "B1", "B2", "C1"):
        configs[f"{level}-journey"] = {
            "id": f"{level}-journey",
            "label": f"{level} Journey",
            "cefrLevel": level,
            "wordsPerStep": 10
        }
    return configs

DEFAULT_JOURNEYS = _make_default_configs()

# ---------- Helpers (unchanged) ----------
def get_user_filename(user):
    safe = "".join(c for c in user if c.isalnum() or c in (" ", "_", "-")).rstrip().replace(" ", "_")
    if not safe:
        safe = "default"
    return os.path.join(PROFILES_DIR, safe + ".json")

def load_profile(user):
    path = get_user_filename(user)
    if os.path.exists(path):
        try:
            with open(path, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception as e:
            print(f"ERROR loading profile {path}: {e}")
            return None
    return None

def save_profile(user, profile):
    path = get_user_filename(user)
    try:
        dir_name = os.path.dirname(path)
        with tempfile.NamedTemporaryFile(mode="w", encoding="utf-8", dir=dir_name, delete=False, suffix=".tmp") as tmp:
            json.dump(profile, tmp, ensure_ascii=False, indent=2)
            tmp_path = tmp.name
        os.replace(tmp_path, path)
        return True
    except Exception as e:
        print(f"ERROR saving profile {path}: {e}")
        traceback.print_exc()
        return False

def strip_profile(profile):
    if profile and "password" in profile:
        del profile["password"]
    return profile

def make_default_profile(user, password):
    return {
        "vocabulary": [],
        "testHistory": {},
        "resumableTests": {},
        "wordStatus": {},
        "correctSentences": 0,
        "lastActive": None,
        "username": user,
        "password": generate_password_hash(password, method='pbkdf2:sha256'),
        "isAdmin": (user == ADMIN_USERNAME),
        "journeyProgress": {}         # dict of journeyId → progress
    }

def load_journeys():
    if not os.path.exists(JOURNEY_FILE):
        return DEFAULT_JOURNEYS
    try:
        with open(JOURNEY_FILE, "r", encoding="utf-8") as f:
            return json.load(f)
    except Exception as e:
        print(f"ERROR loading journey configs: {e}")
        return DEFAULT_JOURNEYS

def is_admin(username, password):
    if username != ADMIN_USERNAME:
        return False
    profile = load_profile(username)
    if not profile or "password" not in profile:
        return False
    return check_password_hash(profile["password"], password)

def is_valid_password(pw: str) -> bool:
    if len(pw) < 12:
        return False
    has_upper = any(c.isupper() for c in pw)
    has_lower = any(c.islower() for c in pw)
    has_digit = any(c.isdigit() for c in pw)
    has_special = any(c in "!@#$%^&*()-_=+[{]}\\|;:'\",<.>/?`~" for c in pw)
    return has_upper and has_lower and has_digit and has_special

# ---------- Endpoints ----------
@app.route("/login", methods=["POST"])
def login():
    data = request.get_json() or {}
    user = (data.get("user") or "").strip()
    password = (data.get("password") or "").strip()
    if not user or not password:
        return jsonify({"error": "Username and password required."}), 400
    if not is_valid_password(password):
        return jsonify({"error": "Password must be at least 12 characters and include uppercase, lowercase, digit, and special character."}), 400
    profile = load_profile(user)
    if profile is None:
        new_profile = make_default_profile(user, password)
        if save_profile(user, new_profile):
            return jsonify(strip_profile(new_profile))
        else:
            return jsonify({"error": "Could not create profile."}), 500
    else:
        if "password" not in profile:
            return jsonify({"error": "Account needs to be recreated."}), 400
        if check_password_hash(profile["password"], password):
            # Ensure journeyProgress exists
            if "journeyProgress" not in profile:
                profile["journeyProgress"] = {}
            return jsonify(strip_profile(profile))
        else:
            return jsonify({"error": "Invalid password."}), 401

@app.route("/profile", methods=["POST"])
def update_profile():
    header = request.headers.get("X-Profile-Password", "")
    user = request.args.get("user", "")
    if not user or not header:
        return jsonify({"error": "Missing user or password header."}), 400
    profile = load_profile(user)
    if not profile or "password" not in profile:
        return jsonify({"error": "Profile not found."}), 404
    if not check_password_hash(profile["password"], header):
        return jsonify({"error": "Unauthorized."}), 401
    new_profile = request.get_json()
    if not isinstance(new_profile, dict):
        return jsonify({"error": "Invalid profile format."}), 400
    new_profile["password"] = profile["password"]
    if save_profile(user, new_profile):
        return jsonify({"status": "ok"})
    else:
        return jsonify({"error": "Failed to save profile."}), 500

# ── Journey endpoints ─────────────────────────────
@app.route("/journeys", methods=["GET"])
def get_journeys():
    return jsonify(load_journeys())

@app.route("/journeys", methods=["POST"])
def save_journeys():
    user = request.args.get("user", "")
    password = request.headers.get("X-Profile-Password", "")
    if not is_admin(user, password):
        return jsonify({"error": "Unauthorized"}), 403
    data = request.get_json()
    if not isinstance(data, dict):
        return jsonify({"error": "Invalid data"}), 400
    try:
        with open(JOURNEY_FILE, "w", encoding="utf-8") as f:
            json.dump(data, f, indent=2)
        return jsonify({"status": "ok"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# ---------- Transcription (unchanged) ----------
@app.route("/transcribe", methods=["POST"])
def transcribe():
    if "audio" not in request.files:
        return jsonify({"error": "No audio file"}), 400
    audio_file = request.files["audio"]
    audio_data = audio_file.read()
    try:
        wf = wave.open(io.BytesIO(audio_data), "rb")
    except Exception as e:
        return jsonify({"error": "Invalid WAV file"}), 400
    if wf.getnchannels() != 1 or wf.getsampwidth() != 2 or wf.getframerate() != 16000:
        return jsonify({"error": "Audio must be 16kHz mono PCM"}), 400
    rec = KaldiRecognizer(model, 16000)
    rec.SetWords(True)
    while True:
        data = wf.readframes(4000)
        if len(data) == 0:
            break
        rec.AcceptWaveform(data)
    final_result = json.loads(rec.FinalResult())
    text = final_result.get("text", "")
    words = final_result.get("result", [])
    if words:
        confidence = sum(w["conf"] for w in words) / len(words)
    else:
        confidence = 0.0
    return jsonify({"text": text, "confidence": confidence})

if __name__ == "__main__":
    ssl_context = (
        '192.168.68.123+3.pem',
        '192.168.68.123+3-key.pem'
    )
    app.run(host="0.0.0.0", port=5000, debug=False, use_reloader=False, ssl_context=ssl_context)