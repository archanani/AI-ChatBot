# chatbot-api

A minimal example Python script that demonstrates checking for an OPENAI_API_KEY and making a harmless OpenAI API call.

## Setup

1. Create and activate a virtual environment (recommended):

```powershell
python -m venv .venv; .\.venv\Scripts\Activate.ps1
```

2. Install dependencies:

```powershell
pip install -r requirements.txt
```

3. Set your OpenAI API key in the environment (PowerShell):

```powershell
$env:OPENAI_API_KEY = "sk-..."
```

4. Run the script:

```powershell
python src\main.py
```

Notes:
- Do NOT try to pip install the `os` module; it's part of Python's standard library.
- The requirements file lists `openai` as the dependency.
