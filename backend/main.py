from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from backend.predictor import predict


app = FastAPI(
    title="Heart Disease Prediction API",
    version="1.0.0"
)
# Configure CORS Middleware to handle OPTIONS handshakes
app.add_middleware(
    CORSMiddleware,
    # In production, replace with your exact React app URL
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],  # This explicitly opens up POST, GET, OPTIONS, etc.
    # This allows x-api-key and Content-Type to pass through
    allow_headers=["*"],
)

# input schema matching training features


class HeartDiseaseInput(BaseModel):
    age: int
    sex: int
    cp: int
    trestbps: float
    chol: float
    fbs: int
    restecg: int
    thalach: float
    exang: int
    oldpeak: float
    slope: int
    ca: int
    thal: int


@app.get("/health")
def health_check():
    return {"status": "ok"}


# Heart disease prediction endpoint
@app.post("/predict-heart-disease")
def predict_heart_disease(input_data: HeartDiseaseInput):
    input_data = input_data.model_dump()
    result = predict(input_data=input_data)
    return {
        "prediction": result["prediction"],
        "probability": result["probability"],
        "diagnosis": (
            "Heart Disease Detected"
            if result["prediction"] == 1
            else "No Heart Disease Detected"
        )
    }
