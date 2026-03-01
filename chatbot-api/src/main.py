import os

from dotenv import load_dotenv
from fastapi import FastAPI
from pydantic import BaseModel
from groq import Groq
from fastapi.middleware.cors import CORSMiddleware

load_dotenv()

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # or restrict to ["http://localhost:3000"]
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
system_prompt = {
    "role": "system",
    "content":
        "You are a helpful assistant. You reply with very short answers."
}
chat_history = [system_prompt]  # This will store the conversation history


# Define request model
class ChatRequest(BaseModel):
    message: str


client = Groq(api_key=os.getenv("GROQ_API_KEY"))  # Replace with your actual API key


@app.get("/")
def read_root():
    return {"message": "Welcome to the AI Chatbot API"}


@app.post("/chat")
async def chat_endpoint(request: ChatRequest):
    chat_history.append({"role": "user", "content": request.message})
    response = client.chat.completions.create(
        model=os.getenv("MODEL"),
        messages=chat_history,
        max_tokens=150,
        temperature=0.7
    )
    reply = response.choices[0].message.content
    chat_history.append({"role": "assistant", "content": reply})
    return {"reply": reply, "history": chat_history}


@app.post("/clear")
def clear_chat():
    global chat_history
    chat_history = [system_prompt]
    return {"message": "Chat history cleared."}
