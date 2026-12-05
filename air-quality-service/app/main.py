
from fastapi import FastAPI
from .database import engine, Base
from . import models
from .routes import air_quality

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="EcoCampus Air Quality & Environment",
    description="Smart Campus Environmental Monitoring Service",
    version="1.0.0"
)

app.include_router(air_quality.router)

@app.get("/")
def home():
    return {
        "message": "Welcome to EcoCampus Air Quality Service",
        "status": "Running"
    }

@app.get("/health")
def health():
    return {
        "service": "Air Quality & Environment",
        "status": "Healthy"
    }
