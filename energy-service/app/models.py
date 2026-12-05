
from sqlalchemy import Column, Integer, String, Float, DateTime
from datetime import datetime, timezone

from .database import Base


class EnergyReading(Base):

    __tablename__ = "energy_readings"

    id = Column(Integer, primary_key=True, index=True)

    building = Column(String, nullable=False)

    room = Column(String, nullable=False)

    consumption = Column(Float, nullable=False)

    timestamp = Column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc)
    )
