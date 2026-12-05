
from pydantic import BaseModel, Field, ConfigDict


class EnergyReadingCreate(BaseModel):

    building: str = Field(min_length=1)
    room: str = Field(min_length=1)
    consumption: float = Field(gt=0)


class EnergyReadingResponse(BaseModel):

    id: int
    building: str
    room: str
    consumption: float

    model_config = ConfigDict(from_attributes=True)
