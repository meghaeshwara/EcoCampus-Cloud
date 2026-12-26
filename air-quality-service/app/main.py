
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .database import engine, Base
from . import models
from .routes import air_quality

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="EcoCampus Air Quality & Environment",
    description="Smart Campus Environmental Monitoring Service",
    version="1.0.0"
)

# Allow the React frontend to communicate with this service
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173","http://localhost:8080","http://localhost:8081"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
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
