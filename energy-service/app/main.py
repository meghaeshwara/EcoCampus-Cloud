from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .database import engine, Base
from .routes import energy

# Create database tables
Base.metadata.create_all(bind=engine)

# Create FastAPI application
app = FastAPI(
    title="EcoCampus Energy Management",
    description="Smart Campus Energy Monitoring Service",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:8080","http://localhost:8081"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# Register Energy API routes
app.include_router(energy.router)


@app.get("/")
def home():
    return {
        "message": "Welcome to EcoCampus Energy Service",
        "status": "Running"
    }


@app.get("/health")
def health():
    return {
        "service": "Energy Management",
        "status": "Healthy"
    }
