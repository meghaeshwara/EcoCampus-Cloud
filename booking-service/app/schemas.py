
from pydantic import BaseModel, Field, ConfigDict

class BookingCreate(BaseModel):
    facility: str = Field(min_length=1)
    booked_by: str = Field(min_length=1)
    booking_date: str
    start_time: str
    end_time: str


class BookingResponse(BaseModel):
    id: int
    facility: str
    booked_by: str
    booking_date: str
    start_time: str
    end_time: str
    status: str

    model_config = ConfigDict(from_attributes=True)


class TicketCreate(BaseModel):
    title: str = Field(min_length=1)
    description: str = Field(min_length=1)
    priority: str = "Medium"


class TicketResponse(BaseModel):
    id: int
    title: str
    description: str
    priority: str
    status: str

    model_config = ConfigDict(from_attributes=True)
