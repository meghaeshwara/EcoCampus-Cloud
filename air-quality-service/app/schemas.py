
from pydantic import BaseModel, Field, ConfigDict

class AirQualityCreate(BaseModel):
    location: str = Field(min_length=1)
    pm25: float = Field(ge=0)
    pm10: float = Field(ge=0)
    co2: float = Field(ge=0)
    temperature: float
    humidity: float = Field(ge=0, le=100)

class AirQualityResponse(BaseModel):
    id: int
    location: str
    pm25: float
    pm10: float
    co2: float
    temperature: float
    humidity: float

    model_config = ConfigDict(from_attributes=True)
