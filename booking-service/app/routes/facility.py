
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from ..database import get_db
from ..models import FacilityBooking, SupportTicket
from ..schemas import (
    BookingCreate,
    BookingResponse,
    TicketCreate,
    TicketResponse
)

router = APIRouter(
    prefix="/facility",
    tags=["Facility Booking & Ticketing"]
)


# -------------------------------
# FACILITY BOOKING APIs
# -------------------------------

@router.post("/bookings", response_model=BookingResponse)
def create_booking(
    booking: BookingCreate,
    db: Session = Depends(get_db)
):
    new_booking = FacilityBooking(**booking.model_dump())
    db.add(new_booking)
    db.commit()
    db.refresh(new_booking)
    return new_booking


@router.get("/bookings", response_model=list[BookingResponse])
def get_bookings(db: Session = Depends(get_db)):
    return db.query(FacilityBooking).all()


@router.get("/bookings/{booking_id}", response_model=BookingResponse)
def get_booking(booking_id: int, db: Session = Depends(get_db)):
    booking = db.query(FacilityBooking).filter(
        FacilityBooking.id == booking_id
    ).first()

    if booking is None:
        raise HTTPException(status_code=404, detail="Booking not found")

    return booking


@router.patch("/bookings/{booking_id}/status", response_model=BookingResponse)
def update_booking_status(
    booking_id: int,
    status: str,
    db: Session = Depends(get_db)
):
    if status not in ["Pending", "Approved", "Rejected"]:
        raise HTTPException(
            status_code=400,
            detail="Status must be Pending, Approved or Rejected"
        )

    booking = db.query(FacilityBooking).filter(
        FacilityBooking.id == booking_id
    ).first()

    if booking is None:
        raise HTTPException(status_code=404, detail="Booking not found")

    booking.status = status
    db.commit()
    db.refresh(booking)
    return booking


@router.delete("/bookings/{booking_id}")
def delete_booking(booking_id: int, db: Session = Depends(get_db)):
    booking = db.query(FacilityBooking).filter(
        FacilityBooking.id == booking_id
    ).first()

    if booking is None:
        raise HTTPException(status_code=404, detail="Booking not found")

    db.delete(booking)
    db.commit()

    return {"message": "Booking deleted successfully", "id": booking_id}


# -------------------------------
# SUPPORT TICKET APIs
# -------------------------------

@router.post("/tickets", response_model=TicketResponse)
def create_ticket(
    ticket: TicketCreate,
    db: Session = Depends(get_db)
):
    new_ticket = SupportTicket(**ticket.model_dump())
    db.add(new_ticket)
    db.commit()
    db.refresh(new_ticket)
    return new_ticket


@router.get("/tickets", response_model=list[TicketResponse])
def get_tickets(db: Session = Depends(get_db)):
    return db.query(SupportTicket).all()


@router.get("/tickets/{ticket_id}", response_model=TicketResponse)
def get_ticket(ticket_id: int, db: Session = Depends(get_db)):
    ticket = db.query(SupportTicket).filter(
        SupportTicket.id == ticket_id
    ).first()

    if ticket is None:
        raise HTTPException(status_code=404, detail="Ticket not found")

    return ticket


@router.patch("/tickets/{ticket_id}/status", response_model=TicketResponse)
def update_ticket_status(
    ticket_id: int,
    status: str,
    db: Session = Depends(get_db)
):
    if status not in ["Open", "In Progress", "Resolved"]:
        raise HTTPException(
            status_code=400,
            detail="Status must be Open, In Progress or Resolved"
        )

    ticket = db.query(SupportTicket).filter(
        SupportTicket.id == ticket_id
    ).first()

    if ticket is None:
        raise HTTPException(status_code=404, detail="Ticket not found")

    ticket.status = status
    db.commit()
    db.refresh(ticket)
    return ticket


@router.delete("/tickets/{ticket_id}")
def delete_ticket(ticket_id: int, db: Session = Depends(get_db)):
    ticket = db.query(SupportTicket).filter(
        SupportTicket.id == ticket_id
    ).first()

    if ticket is None:
        raise HTTPException(status_code=404, detail="Ticket not found")

    db.delete(ticket)
    db.commit()

    return {"message": "Ticket deleted successfully", "id": ticket_id}
