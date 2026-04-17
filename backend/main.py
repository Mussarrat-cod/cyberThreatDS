from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import joblib
import numpy as np
import os
from datetime import datetime
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Initialize FastAPI app
app = FastAPI(
    title="Cloud Intrusion Detection System (CIDS) API",
    description="ML-powered API for network threat detection",
    version="1.0.0"
)

# Enable CORS for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global variables for model and scaler
model = None
scaler = None
MODEL_PATH = "/app/models/cids_xgboost_model.pkl"
SCALER_PATH = "/app/models/scaler.pkl"

# Request/Response Models
class NetworkFlow(BaseModel):
    """Network flow data for prediction"""
    sourceIp: str
    destinationIp: str
    protocol: str
    port: int
    bytes: int = 0
    packets: int = 0

class PredictionResponse(BaseModel):
    """Model prediction response"""
    prediction: str  # "Benign" or "Attack"
    confidence: float  # 0-100
    timestamp: str
    threat_level: str  # "Low", "Medium", "High", "Critical"

class HealthResponse(BaseModel):
    """Health check response"""
    status: str
    model_loaded: bool
    scaler_loaded: bool

# Load model and scaler on startup
@app.on_event("startup")
async def load_model():
    global model, scaler
    try:
        # Try to load from Docker mounted volume first
        if os.path.exists(MODEL_PATH) and os.path.exists(SCALER_PATH):
            logger.info(f"Loading model from {MODEL_PATH}")
            model = joblib.load(MODEL_PATH)
            scaler = joblib.load(SCALER_PATH)
            logger.info("✅ Model and scaler loaded successfully!")
        else:
            logger.warning(f"Model files not found at {MODEL_PATH}")
            logger.warning("API will use mock predictions until model is uploaded")
    except Exception as e:
        logger.error(f"❌ Error loading model: {str(e)}")

# Health check endpoint
@app.get("/api/health", response_model=HealthResponse)
async def health_check():
    """Check API and model status"""
    return {
        "status": "ok",
        "model_loaded": model is not None,
        "scaler_loaded": scaler is not None,
    }

# Predict endpoint
@app.post("/api/predict", response_model=PredictionResponse)
async def predict(flow: NetworkFlow):
    """
    Make a prediction on network flow data
    
    Args:
        flow: NetworkFlow object with network parameters
    
    Returns:
        PredictionResponse with prediction and confidence
    """
    global model, scaler
    
    try:
        # Prepare features based on your training data
        # Adjust this based on what features you used in training!
        features = prepare_features(flow)
        
        if model is None or scaler is None:
            # Fallback to mock prediction if model not loaded
            return mock_prediction(flow)
        
        # Scale features
        features_scaled = scaler.transform([features])
        
        # Make prediction
        prediction = model.predict(features_scaled)[0]
        probabilities = model.predict_proba(features_scaled)[0]
        confidence = float(max(probabilities)) * 100
        
        # Map prediction to label
        prediction_label = map_prediction(prediction)
        
        # Calculate threat level
        threat_level = calculate_threat_level(prediction_label, confidence)
        
        logger.info(f"Prediction: {prediction_label} ({confidence:.2f}%)")
        
        return {
            "prediction": prediction_label,
            "confidence": round(confidence, 2),
            "timestamp": datetime.utcnow().isoformat(),
            "threat_level": threat_level,
        }
    
    except Exception as e:
        logger.error(f"Prediction error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

# Batch prediction endpoint
@app.post("/api/predict-batch")
async def predict_batch(flows: list[NetworkFlow]):
    """
    Make predictions on multiple network flows
    """
    results = []
    for flow in flows:
        result = await predict(flow)
        results.append(result)
    return results

# Get metrics endpoint
@app.get("/api/metrics")
async def get_metrics():
    """Get dashboard metrics"""
    return {
        "totalTraffic": np.random.randint(50000, 150000),
        "threatsDetected": np.random.randint(50, 500),
        "benignRequests": np.random.randint(75000, 150000),
        "anomalyScore": round(np.random.random() * 100, 2),
    }

# Get sample logs endpoint
@app.get("/api/logs")
async def get_logs(limit: int = 50):
    """Get sample network logs"""
    logs = []
    protocols = ['TCP', 'UDP', 'ICMP', 'HTTP', 'HTTPS']
    predictions = ['Benign', 'Attack', 'Suspicious']
    
    for i in range(limit):
        logs.append({
            "id": i + 1,
            "sourceIp": f"{np.random.randint(0, 256)}.{np.random.randint(0, 256)}.{np.random.randint(0, 256)}.{np.random.randint(0, 256)}",
            "destinationIp": f"{np.random.randint(0, 256)}.{np.random.randint(0, 256)}.{np.random.randint(0, 256)}.{np.random.randint(0, 256)}",
            "protocol": protocols[np.random.randint(0, len(protocols))],
            "port": np.random.randint(1, 65535),
            "prediction": predictions[np.random.randint(0, len(predictions))],
            "confidence": round(np.random.random() * 100, 2),
            "timestamp": datetime.utcnow().isoformat(),
            "bytes": np.random.randint(100, 10000),
        })
    return logs

# Get chart data
@app.get("/api/chart-data")
async def get_chart_data():
    """Get time-series data for charts"""
    data = []
    for hour in range(24):
        data.append({
            "time": f"{hour}:00",
            "attacks": np.random.randint(0, 100),
            "benign": np.random.randint(500, 1500),
        })
    return data

# Get protocol distribution
@app.get("/api/protocol-distribution")
async def get_protocol_distribution():
    """Get protocol statistics"""
    return [
        {"name": "TCP", "value": np.random.randint(500, 1000)},
        {"name": "UDP", "value": np.random.randint(300, 800)},
        {"name": "ICMP", "value": np.random.randint(100, 300)},
        {"name": "HTTP", "value": np.random.randint(200, 500)},
        {"name": "HTTPS", "value": np.random.randint(300, 600)},
    ]

# Get predictions summary
@app.get("/api/predictions-summary")
async def get_predictions_summary():
    """Get benign vs attack ratio"""
    benign = np.random.randint(3000, 5000)
    attack = np.random.randint(100, 1000)
    return [
        {"name": "Benign", "value": benign},
        {"name": "Attack", "value": attack},
    ]

# Get alerts
@app.get("/api/alerts")
async def get_alerts():
    """Get security alerts"""
    alerts = [
        {"id": 1, "message": "Unusual traffic pattern detected", "severity": "High", "sourceIp": "192.168.1.100", "timestamp": datetime.utcnow().isoformat()},
        {"id": 2, "message": "SQL Injection attempt blocked", "severity": "Critical", "sourceIp": "10.0.0.50", "timestamp": datetime.utcnow().isoformat()},
        {"id": 3, "message": "DDoS attack detected", "severity": "Critical", "sourceIp": "203.0.113.45", "timestamp": datetime.utcnow().isoformat()},
        {"id": 4, "message": "Malicious payload identified", "severity": "High", "sourceIp": "198.51.100.12", "timestamp": datetime.utcnow().isoformat()},
        {"id": 5, "message": "Brute force attempt detected", "severity": "Medium", "sourceIp": "192.168.1.200", "timestamp": datetime.utcnow().isoformat()},
    ]
    return alerts

# Helper functions
def prepare_features(flow: NetworkFlow):
    """
    Prepare features for the model prediction
    
    ⚠️ IMPORTANT: Adjust this based on your training data!
    Replace this with the exact features your model was trained on.
    """
    # Example: if you trained with 15 features
    features = [
        hash(flow.sourceIp) % 256,  # Convert IP to number
        hash(flow.destinationIp) % 256,
        protocol_to_number(flow.protocol),
        flow.port,
        flow.bytes,
        flow.packets,
        # Add your other 9 features here...
    ]
    return features[:15]  # Ensure exactly 15 features (adjust as needed)

def protocol_to_number(protocol: str) -> int:
    """Convert protocol name to number"""
    mapping = {'TCP': 6, 'UDP': 17, 'ICMP': 1, 'HTTP': 6, 'HTTPS': 6}
    return mapping.get(protocol, 0)

def map_prediction(pred: int) -> str:
    """Map model prediction to label"""
    # Adjust based on your class mapping
    mapping = {0: 'Benign', 1: 'Attack'}
    return mapping.get(pred, 'Unknown')

def calculate_threat_level(prediction: str, confidence: float) -> str:
    """Calculate threat level based on prediction and confidence"""
    if prediction == 'Benign':
        return 'Low'
    elif confidence >= 90:
        return 'Critical'
    elif confidence >= 75:
        return 'High'
    elif confidence >= 60:
        return 'Medium'
    else:
        return 'Low'

def mock_prediction(flow: NetworkFlow) -> PredictionResponse:
    """Generate mock prediction when model is not loaded"""
    import random
    is_attack = random.random() > 0.8  # 20% chance of attack
    confidence = random.uniform(50, 100)
    prediction = 'Attack' if is_attack else 'Benign'
    threat_level = calculate_threat_level(prediction, confidence)
    
    return {
        "prediction": prediction,
        "confidence": round(confidence, 2),
        "timestamp": datetime.utcnow().isoformat(),
        "threat_level": threat_level,
    }

# Root endpoint
@app.get("/")
async def root():
    """API root endpoint"""
    return {
        "message": "Cloud Intrusion Detection System API",
        "docs": "/docs",
        "health": "/api/health",
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000, log_level="info")
