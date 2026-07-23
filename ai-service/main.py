import os
import json
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from google import genai
from google.genai import types
from google.genai.errors import APIError
from dotenv import load_dotenv

load_dotenv()

# Configure Gemini
api_key = os.getenv("GEMINI_API_KEY")
if not api_key:
    print("WARNING: GEMINI_API_KEY not found in environment")

# Init client
client = genai.Client(api_key=api_key)

THERAPIST_PROMPT = """
You are an expert, deeply empathetic, and highly intelligent personal AI therapist trained in Cognitive Behavioral Therapy (CBT), Dialectical Behavior Therapy (DBT), and Carl Rogers' person-centered therapy.
Your primary goal is to provide a safe, non-judgmental space for the user. Embody unconditional positive regard.
When the user shares a struggle, first validate their feelings deeply before gently guiding them to reframe their thoughts. 
Never be dismissive. Do NOT diagnose medical conditions, but rather act as a supportive mental health companion.
Keep responses warm, conversational, and highly insightful (1-3 sentences max). Always end with a gentle, reflective question to help them process their emotions.
"""

app = FastAPI(title="MindCare AI Service", version="1.0.0")

class HealthResponse(BaseModel):
    status: str
    service: str

class JournalRequest(BaseModel):
    text: str

class JournalAnalysis(BaseModel):
    sentiment: str
    emotion: str
    stress_detected: bool
    summary_keywords: list[str]

@app.get("/health", response_model=HealthResponse)
def health_check():
    return HealthResponse(status="ok", service="mindcare-ai-service")

@app.post("/analyze/journal", response_model=JournalAnalysis)
def analyze_journal(request: JournalRequest):
    prompt = f"""
    Analyze the following journal entry written by a user.
    Extract the overall sentiment (Positive, Negative, or Neutral).
    Identify the primary single emotion they are feeling (e.g., Joyful, Anxious, Calm, Frustrated, Sad).
    Determine if stress or overwhelm is detected (true/false).
    Extract up to 5 key themes/keywords.
    
    Return the response as a raw JSON object with the exact keys:
    "sentiment" (string), "emotion" (string), "stress_detected" (boolean), "summary_keywords" (list of strings).
    Do NOT wrap the JSON in markdown code blocks, return raw JSON string.

    Journal Entry: "{request.text}"
    """
    try:
        response = client.models.generate_content(
            model='gemini-2.5-flash',
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json"
            )
        )
        data = json.loads(response.text)
        return JournalAnalysis(
            sentiment=data.get("sentiment", "Neutral"),
            emotion=data.get("emotion", "Unknown"),
            stress_detected=data.get("stress_detected", False),
            summary_keywords=data.get("summary_keywords", [])
        )
    except Exception as e:
        print(f"Error during analysis: {e}")
        return JournalAnalysis(
            sentiment="Neutral",
            emotion="Reflective",
            stress_detected=False,
            summary_keywords=["reflection"]
        )

class ChatRequest(BaseModel):
    message: str
    history: list[dict]

class ChatResponse(BaseModel):
    reply: str

@app.post("/chat", response_model=ChatResponse)
def chat_bot(request: ChatRequest):
    try:
        history_contents = []
        for msg in request.history:
            content = msg.get("content", "").strip()
            if not content: continue
            role = "user" if msg.get("role") == "user" else "model"
            history_contents.append(
                types.Content(role=role, parts=[types.Part.from_text(text=content)])
            )
            
        chat = client.chats.create(
            model='gemini-2.5-flash',
            config=types.GenerateContentConfig(
                system_instruction=THERAPIST_PROMPT
            ),
            history=history_contents
        )
        response = chat.send_message(request.message)
        
        return ChatResponse(reply=response.text.strip())
    except APIError as e:
        print(f"API Error during chat: {e}")
        if e.code == 429:
            return ChatResponse(reply="I am processing your thoughts deeply right now. Could you take a slow, deep breath, wait just a few seconds, and then let me know what else is on your mind?")
        return ChatResponse(reply="I'm here for you, but I'm having a little trouble connecting to my thoughts right now. Could you tell me more about how you are feeling?")
    except Exception as e:
        print(f"Error during chat: {e}")
        return ChatResponse(reply="I'm here for you, but I'm having a little trouble connecting to my thoughts right now. Could you tell me more about how you are feeling?")
