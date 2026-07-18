import os
import uuid
import json
import datetime
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from textblob import TextBlob
from azure.storage.blob import BlobServiceClient

# Local Azurite connection string from your setup
AZURE_STORAGE_CONNECTION_STRING = "DefaultEndpointsProtocol=http;AccountName=devstoreaccount1;AccountKey=Eby8vdM0gYwdN3oG1N7VxE6A4ekAz/+UiW14vFWhPTbQQ==;BlobEndpoint=http://127.0.0.1:10000/devstoreaccount1;"

app = FastAPI(title="Aegis AI Azure Interview Core")

# Enable CORS for frontend connectivity
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Azure Blob Service Client using Azurite
try:
    blob_service_client = BlobServiceClient.from_connection_string(AZURE_STORAGE_CONNECTION_STRING)
    # Ensure the container exists locally in Azurite
    container_name = "interview-telemetry-vault"
    container_client = blob_service_client.get_container_client(container_name)
    if not container_client.exists():
        container_client.create_container()
except Exception as e:
    print(f"Azurite initialization warning: {e}")

class InterviewPayload(BaseModel):
    question: str
    user_response: str
    simulated_speech_pitch: float
    simulated_speaking_rate: int

def compute_behavioral_metrics(text: str, pitch: float, wpm: int):
    blob = TextBlob(text)
    sentiment_score = blob.sentiment.polarity
    
    if sentiment_score > 0.2:
        primary_emotion = "Confident & Optimistic"
    elif sentiment_score < -0.2:
        primary_emotion = "Apprehensive / Defensive"
    else:
        primary_emotion = "Objective & Analytical"
        
    if wpm > 180 or pitch > 220:
        stress_level = "High (Potential Anxiety)"
    elif wpm < 100:
        stress_level = "Elevated (Hesitation)"
    else:
        stress_level = "Calm & Regulated"
        
    return {
        "sentiment_polarity": round(sentiment_score, 2),
        "primary_emotion": primary_emotion,
        "stress_level": stress_level,
        "coherence_score": min(100, max(40, int(100 - (wpm % 40))))
    }

@app.post("/api/evaluate-interview")
async def evaluate_interview(payload: InterviewPayload):
    session_id = str(uuid.uuid4())
    timestamp = datetime.datetime.utcnow().isoformat()
    
    analytics = compute_behavioral_metrics(
        payload.user_response, 
        payload.simulated_speech_pitch, 
        payload.simulated_speaking_rate
    )
    
    telemetry_data = {
        "session_id": session_id,
        "timestamp": timestamp,
        "question": payload.question,
        "response_text": payload.user_response,
        "speech_telemetry": {
            "avg_pitch_hz": payload.simulated_speech_pitch,
            "words_per_minute": payload.simulated_speaking_rate
        },
        "analytics_output": analytics
    }
    
    try:
        # ==========================================================
        # FIXED CLOUD WORKLOAD: NATIVE AZURE BLOB STORAGE
        # ==========================================================
        blob_client = blob_service_client.get_blob_client(
            container="interview-telemetry-vault", 
            blob=f"logs/{session_id}.json"
        )
        # Upload the JSON payload directly into local Azurite container storage
        blob_client.upload_blob(json.dumps(telemetry_data, indent=4), overwrite=True)
        
        return {"status": "success", "session_id": session_id, "data": telemetry_data}
        
    except Exception as e:
        return {
            "status": "simulation_mode",
            "message": f"Azurite local storage bypassed ({str(e)}). Analysis succeeded.",
            "data": telemetry_data
        }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)