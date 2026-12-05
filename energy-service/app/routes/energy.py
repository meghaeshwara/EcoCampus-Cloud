
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from ..database import get_db
from ..models import EnergyReading
from ..schemas import (
    EnergyReadingCreate,
    EnergyReadingResponse
)

router = APIRouter(
    prefix="/energy",
    tags=["Energy Management"]
)


# Add new electricity reading
@router.post("/readings", response_model=EnergyReadingResponse)
def create_reading(
    reading: EnergyReadingCreate,
    db: Session = Depends(get_db)
):

    new_reading = EnergyReading(
        building=reading.building,
        room=reading.room,
        consumption=reading.consumption
    )

    db.add(new_reading)
    db.commit()
    db.refresh(new_reading)

    return new_reading


# Get all electricity readings
@router.get("/readings")
def get_readings(db: Session = Depends(get_db)):

    readings = db.query(EnergyReading).all()

    return readings


# Get reading by ID
@router.get("/readings/{reading_id}")
def get_reading(
    reading_id: int,
    db: Session = Depends(get_db)
):

    reading = db.query(EnergyReading).filter(
        EnergyReading.id == reading_id
    ).first()

    if reading is None:
        raise HTTPException(
            status_code=404,
            detail="Energy reading not found"
        )

    return reading


@router.delete("/readings/{reading_id}")
def delete_reading(reading_id: int, db: Session = Depends(get_db)):
    reading = db.query(EnergyReading).filter(
        EnergyReading.id == reading_id
    ).first()

    if reading is None:
        raise HTTPException(
            status_code=404,
            detail="Energy reading not found"
        )

    db.delete(reading)
    db.commit()

    return {
        "message": "Energy reading deleted successfully",
        "id": reading_id
    }

