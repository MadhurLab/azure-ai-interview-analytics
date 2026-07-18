AZURE_STORAGE_CONNECTION_STRING = "DefaultEndpointsProtocol=http;AccountName=devstoreaccount1;AccountKey=Eby8vdM0gYwdN3oG1N7VxE6A4ekAz/+UiW14vFWhPTbQQ==;BlobEndpoint=http://127.0.0.1:10000/devstoreaccount1;"
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from textblob import TextBlob
import datetime
import uuid
import boto3
import json

app = FastAPI(title="Aegis AI Interview Core")

# Enable CORS for frontend connectivity
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize AWS SDK (boto3)
# Note: In production, configure credentials via 'aws configure' in the CLI
s3_client = boto3.client('s3', region_name='us-east-1')
dynamodb = boto3.resource('dynamodb', region_name='us-east-1')

S3_BUCKET_NAME = "interview-simulator-telemetry-vault"
DYNAMO_TABLE_NAME = "InterviewPerformanceAnalytics"

class InterviewPayload(BaseModel):
    question: str
    user_response: str
    simulated_speech_pitch: float  # Hz (simulated speech feature)
    simulated_speaking_rate: int   # Words per minute

def compute_behavioral_metrics(text: str, pitch: float, wpm: int):
    # 1. Linguistic Sentiment Analysis
    blob = TextBlob(text)
    sentiment_score = blob.sentiment.polarity  # Range: -1.0 to 1.0
    
    # 2. Heuristic Emotional Analysis
    if sentiment_score > 0.2:
        primary_emotion = "Confident & Optimistic"
    elif sentiment_score < -0.2:
        primary_emotion = "Apprehensive / Defensive"
    else:
        primary_emotion = "Objective & Analytical"
        
    # Stress/Arousal estimation based on audio feature inputs (Pitch variance & WPM)
    # Normative relaxed interview speech: ~130-160 WPM, stable pitch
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
        "coherence_score": min(100, max(40, int(100 - (wpm % 40)))) # Dummy behavioral baseline
    }

@app.post("/api/evaluate-interview")
async def evaluate_interview(payload: InterviewPayload):
    try:
        session_id = str(uuid.uuid4())
        timestamp = datetime.datetime.utcnow().isoformat()
        
        # Calculate AI metrics
        analytics = compute_behavioral_metrics(
            payload.user_response, 
            payload.simulated_speech_pitch, 
            payload.simulated_speaking_rate
        )
        
        # Compile structured telemetry packet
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
        
        # ==========================================================
        # CLOUD WORKLOAD COMPONENT (AWS Integration)
        # ==========================================================
        # Task A: Archive raw payload packet to Amazon S3 Bucket
        s3_client.put_object(
            Bucket=S3_BUCKET_NAME,
            Key=f"logs/{session_id}.json",
            Body=json.dumps(telemetry_data, indent=4),
            ContentType="application/json"
        )
        
        # Task B: Write relational parameters into Amazon DynamoDB Table
        table = dynamodb.Table(DYNAMO_TABLE_NAME)
        table.put_item(Item={
            'SessionID': session_id,
            'Timestamp': timestamp,
            'SentimentPolarity': str(analytics["sentiment_polarity"]),
            'PrimaryEmotion': analytics["primary_emotion"],
            'StressLevel': analytics["stress_level"],
            'Coherence': analytics["coherence_score"]
        })
        # ==========================================================
        
        return {"status": "success", "session_id": session_id, "data": telemetry_data}
        
    except Exception as e:
        # Fallback return to allow testing even if local AWS credentials aren't bound yet
        return {
            "status": "simulation_mode",
            "message": f"AWS connection bypassed ({str(e)}). Local analysis succeeded.",
            "data": telemetry_data
        }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)