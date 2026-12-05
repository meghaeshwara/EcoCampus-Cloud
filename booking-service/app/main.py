
from fastapi import FastAPI
from .database import engine, Base
from . import models
from .routes import facility

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="EcoCampus Facility Booking & Ticketing",
    description="Smart Campus Facility Management Service",
    version="1.0.0"
)

app.include_router(facility.router)

@app.get("/")
def home():
    return {
        "message": "Welcome to EcoCampus Facility Service",
        "status": "Running"
    }

@app.get("/health")
def health():
    return {
        "service": "Facility Booking & Ticketing",
        "status": "Healthy"
    }
