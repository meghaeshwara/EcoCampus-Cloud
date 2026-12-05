
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from ..database import get_db
from ..models import AirQualityReading
from ..schemas import AirQualityCreate, AirQualityResponse

router = APIRouter(
    prefix="/air-quality",
    tags=["Air Quality & Environment"]
)

@router.post("/readings", response_model=AirQualityResponse)
def create_reading(
    reading: AirQualityCreate,
    db: Session = Depends(get_db)
):
    new_reading = AirQualityReading(**reading.model_dump())

    db.add(new_reading)
    db.commit()
    db.refresh(new_reading)

    return new_reading


@router.get("/readings", response_model=list[AirQualityResponse])
def get_readings(db: Session = Depends(get_db)):
    return db.query(AirQualityReading).all()


@router.get("/readings/{reading_id}", response_model=AirQualityResponse)
def get_reading(reading_id: int, db: Session = Depends(get_db)):
    reading = db.query(AirQualityReading).filter(
        AirQualityReading.id == reading_id
    ).first()

    if reading is None:
        raise HTTPException(
            status_code=404,
            detail="Air quality reading not found"
        )

    return reading

@router.delete("/readings/{reading_id}")
def delete_reading(
    reading_id: int,
    db: Session = Depends(get_db)
):
    reading = db.query(AirQualityReading).filter(
        AirQualityReading.id == reading_id
    ).first()

    if reading is None:
        raise HTTPException(
            status_code=404,
            detail="Air quality reading not found"
        )

    db.delete(reading)
    db.commit()

    return {
        "message": "Air quality reading deleted successfully",
        "id": reading_id
    }
