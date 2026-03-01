AI Chatbot (React + FastAPI + Groq)
A full‑stack AI chatbot application with a React frontend and FastAPI backend, powered by Groq API for intelligent responses.
Supports interactive conversations, chat history, and a clear/reset functionality.

🚀 Features
- Frontend (React + Vite)
- Modern chat UI with user/assistant bubbles
- Chat history display with option to clear/reset
- Environment variable support via .env (VITE_API_URL)
- Backend (FastAPI + Groq)
- AI‑powered responses using Groq API
- Secure API key management via .env (GROQ_API_KEY, MODEL)
- CORS enabled for frontend communication
- Endpoints:
  - POST /chat → send a message and get AI reply
  - POST /clear → reset chat history
  - GET / → health check

Prerequisites
- Python 3.10+ (adjust venv command if using a different minor version)
- Node.js 14+ / npm (for the frontend)

1) Backend (FastAPI)

Change into the backend folder, create/activate a virtual environment, install dependencies, then run uvicorn from that folder.

Windows (PowerShell) recommended sequence:

```powershell
cd chatbot-api
python -m venv venv
# Activate the virtual environment in PowerShell
.\venv\Scripts\Activate.ps1
# (If you get an ExecutionPolicy error, use: Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned)

pip install -r requirements.txt
# Create a .env file in chatbot-api/ with:
# GROQ_API_KEY=your_groq_api_key_here
# MODEL=your_model_name_here

# Run the server from inside chatbot-api/ (this is the recommended approach):
uvicorn src.main:app --reload --port 8000
```

macOS / Linux (bash):

```bash
cd chatbot-api
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
# Create a .env file in chatbot-api/ with your GROQ_API_KEY and MODEL
uvicorn src.main:app --reload --port 8000
```

Alternative: running uvicorn from the repository root

If you prefer to run the server without changing into the `chatbot-api` folder, tell uvicorn where the app file lives using `--app-dir`. From the repo root you can run:

```bash
# from the repo root (chatbot/)
uvicorn main:app --reload --port 8000 --app-dir chatbot-api/src
```

(Here `main:app` refers to the `main.py` file inside `chatbot-api/src`.)

Common error: "Error loading ASGI app. Could not import module \"main\""

- Why it happens: uvicorn cannot find the module because it was invoked from a directory that doesn't contain the Python module path you passed (or the `--app-dir` wasn’t provided).
- How to fix:
  1. Run the uvicorn command from inside `chatbot-api/` and use the module path `src.main:app` (recommended).
  2. Or, from the repo root, use `--app-dir chatbot-api/src` and `main:app`.
  3. Ensure your virtual environment and dependencies are active/installed.

Quick checks
- Confirm the file exists: `chatbot-api/src/main.py` and that it defines `app = FastAPI()`.
- From `chatbot-api/` you can run a quick import test in Python:

```bash
python -c "import importlib; importlib.import_module('src.main'); print('OK')"
```

If that prints `OK`, uvicorn should be able to import it when run from the same directory.

2) Frontend (React + Vite)

```bash
cd chatbot-ui
npm install
npm run dev
```

Create a `.env` in `chatbot-ui/`:

VITE_API_URL=http://localhost:8000

🖥️ Usage
- Open frontend at http://localhost:5173 (default Vite port).
- Type a message → backend responds via Groq API.
- Click Clear Chat to reset history.

📌 Future Improvements
- User authentication and multi‑session support
- Persistent chat history with database storage
- Deployment scripts for cloud hosting (Azure, AWS, etc.)

Output Sample

![Output Example](assets/screenshot.png)

