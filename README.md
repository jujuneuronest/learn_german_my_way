# Die Der Das Done Right

A full‑stack German learning application with a React (Vite) frontend and a Flask backend. It provides profile management (with Werkzeug password hashing), offline speech recognition via Vosk, a Duolingo‑style preset journey system, and extensive vocabulary tracking across CEFR levels.

![React](https://img.shields.io/badge/React-18-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue)
![Vite](https://img.shields.io/badge/Vite-5-purple)
![Flask](https://img.shields.io/badge/Flask-2.3-red)
![License](https://img.shields.io/badge/license-MIT-green)

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started (Local Development)](#getting-started-local-development)
- [Deployment](#deployment)
  - [Frontend – Vercel](#frontend--vercel)
  - [Backend – Render](#backend--render)
  - [Vosk Speech Server (Optional)](#vosk-speech-server-optional)
- [Admin Dashboard & Journey Customisation](#admin-dashboard--journey-customisation)
- [API Endpoints](#api-endpoints)
- [Environment Variables](#environment-variables)
- [Contributing](#contributing)
- [License](#license)

---

## Features

- **Multi‑user with password protection** – Registration and login via Werkzeug hashing.
- **CEFR‑aligned vocabulary** – Over 4,500 lemmas from A1 to C1, with gender, plural, conjugation, and grammatical notes.
- **Preset Journey System** – A guided, Duolingo‑style pathway that dynamically generates learn‑and‑test steps for each CEFR level. Users can review mistakes, and an adaptive review queue keeps wrong words in rotation.
- **Custom Test Generator** – Filter by CEFR level, word type, topic, grammar form, and test type (German writing, English translation, pronunciation).
- **Offline Pronunciation Practice** – Optional Vosk server for accurate German speech recognition; falls back to browser speech recognition when offline.
- **Interactive Dashboard** – Track progress with per‑CEFR charts, word‑type breakdowns, and a dynamic level ring.
- **Vocabulary List** – Tabbed interface showing correct, incorrect, and “learning” words with pronunciation practice.
- **Admin Panel** – Edit journey configurations directly via a JSON editor.
- **Responsive Design** – Duolingo‑inspired staggered pathway, dark/light mode, and a mobile hamburger navigation.
- **Data Persistence** – Profile syncs automatically to the Flask backend; atomic writes prevent corruption.

---

## Tech Stack

| Layer       | Technology                          |
|-------------|-------------------------------------|
| Frontend    | React 18, TypeScript, Vite          |
| Routing     | React Router v7                     |
| Backend     | Python 3.9, Flask, Flask‑CORS       |
| Auth        | Werkzeug (password hashing)         |
| Speech      | Vosk 1.4 GB German model (offline), browser SpeechRecognition fallback |
| Storage     | JSON files in `profiles/` folder    |
| Deployment  | Vercel (frontend) + Render (backend)|

---

## Project Structure

```
├── public/                 # Static assets (favicon, etc.)
├── src/
│   ├── components/         # React components
│   ├── contexts/           # Profile and lesson contexts
│   ├── data/de/            # German lemma files, tests, lessons
│   ├── scripts/            # Build‑time data processing
│   ├── services/           # Audio, reminders
│   ├── styles/             # CSS (variables, global, per‑component)
│   └── types/              # TypeScript types
├── profiles/               # User profiles (gitignored)
├── vosk_server.py          # Local Vosk + Flask server (development only)
├── profile_server.py       # Production Flask server (Render)
├── requirements.txt        # Python dependencies
└── README.md
```

---

## Getting Started (Local Development)

### Prerequisites
- **Node.js** v18+  
- **Python 3.9** (with pip)  
- (Optional) **Vosk German model** for offline speech recognition

### 1. Clone the repository
```bash
git clone https://github.com/your-username/die-der-das-done-right.git
cd die-der-das-done-right
```

### 2. Install frontend dependencies
```bash
npm install
```

### 3. Set up the backend
```bash
pip install flask flask-cors werkzeug
```
If you want the full Vosk experience, also install `vosk` and download the model:
```bash
pip install vosk
curl -LO https://alphacephei.com/vosk/models/vosk-model-de-tuda-0.6-900k.zip
unzip vosk-model-de-tuda-0.6-900k.zip -d ~/
```

### 4. Generate SSL certificates for local HTTPS
```bash
brew install mkcert   # macOS
mkcert -install
mkcert <your-local-ip> localhost 127.0.0.1 ::1
```
This will create `.pem` files that are already gitignored.

### 5. Start the Flask server
```bash
python vosk_server.py
```
The server will run on `https://<your-local-ip>:5000`.

### 6. Start the Vite development server
```bash
npm run dev
```
Access the app at `https://<your-local-ip>:5173` (or the port shown in the terminal).

To build and preview the production version locally:
```bash
npm run start
```
This builds the app and starts a preview server on `https://<your-local-ip>:4173`.

---

## Deployment

### Frontend – Vercel
1. **Connect your GitHub repository** to Vercel.
2. Set the following environment variables in Vercel’s dashboard:
   - `VITE_PROFILE_SERVER_BASE` = `https://your-app.onrender.com`
   - (Optional) `VITE_VOSK_SERVER_URL` if you have a remote Vosk server; otherwise the browser fallback will be used.
3. **Build command**: `npm run build`
4. **Output directory**: `dist`
5. Deploy!

### Backend – Render
1. **Create a new Web Service** on Render, pointing to your repository.
2. **Root directory**: leave as `.` (if `profile_server.py` is in the root) or set to `server/` if you moved it.
3. **Environment variables**:
   - `PYTHON_VERSION` = `3.9`
   - `ADMIN_USERNAME` = your admin username (e.g., `<your-admin-username>`)
4. **Build command**: `pip install -r requirements.txt`
5. **Start command**: `python profile_server.py`
6. **Persistent disk**: attach a disk mounted at `/opt/render/project/src/profiles` to keep user data.

Once both services are live, the frontend will communicate with the backend via the `VITE_PROFILE_SERVER_BASE` URL.

### Vosk Speech Server (Optional)
The Vosk model is too large for free cloud tiers. You have two options:
- **Local only** – Keep `vosk_server.py` running on your Mac. The browser fallback will handle remote users.
- **Remote Vosk** – Deploy the Vosk server on a machine with a public IP (or use Tailscale/ngrok), and set `VITE_VOSK_SERVER_URL` accordingly.

---

## Admin Dashboard & Journey Customisation

- Navigate to `/admin` while logged in as the admin user (the username is configured via the `ADMIN_USERNAME` environment variable).
- You’ll see a list of CEFR journey configurations (A1–C1).
- Click **Edit JSON** to view the auto‑generated section/step structure.
- Modify the JSON to reorder topics, add custom steps, or delete sections.
- Save to update the server. If `sections` is empty, the journey will be dynamically generated as usual.

---

## API Endpoints

| Method | Endpoint            | Description                                  |
|--------|---------------------|----------------------------------------------|
| POST   | `/login`            | Register or login                            |
| POST   | `/profile?user=...` | Update profile (requires `X-Profile-Password`)|
| GET    | `/journeys`         | Get all journey configurations               |
| POST   | `/journeys`         | Save journey configurations (admin only)     |
| POST   | `/transcribe`       | Submit audio for Vosk transcription (optional)|
| GET    | `/admin/stats`      | Admin usage statistics                       |

---

## Environment Variables

| Variable                  | Used by    | Description                                 |
|---------------------------|------------|---------------------------------------------|
| `VITE_PROFILE_SERVER_BASE`| Frontend   | URL of the profile backend (Render or local) |
| `VITE_VOSK_SERVER_URL`    | Frontend   | URL of the Vosk server (optional)           |
| `ADMIN_USERNAME`          | Backend    | Admin username (set in Render environment)  |
| `PORT`                    | Backend    | Port for the Flask server (default: 5000)   |

---

## Contributing

We welcome issues and pull requests! Please open a discussion first if you plan to add major features. Make sure your code passes TypeScript checks and the build script (`npm run build`).

---

## License

MIT – see the [LICENSE](LICENSE) file for details.

---

**Built with ❤️ for German learners everywhere.**
