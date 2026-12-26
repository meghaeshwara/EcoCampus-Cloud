
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8082/facility",
});

export interface Booking {
  id: number;
  facility: string;
  booked_by: string;
  booking_date: string;
  start_time: string;
  end_time: string;
  status: string;
}

export interface BookingCreate {
  facility: string;
  booked_by: string;
  booking_date: string;
  start_time: string;
  end_time: string;
}

export interface Ticket {
  id: number;
  title: string;
  description: string;
  priority: string;
  status: string;
}

export interface TicketCreate {
  title: string;
  description: string;
  priority: string;
}

export const getBookings = async (): Promise<Booking[]> => {
  const response = await API.get("/bookings");
  return response.data;
};

export const createBooking = async (
  booking: BookingCreate
): Promise<Booking> => {
  const response = await API.post("/bookings", booking);
  return response.data;
};

export const updateBookingStatus = async (
  id: number,
  status: string
): Promise<Booking> => {
  const response = await API.patch(
    `/bookings/${id}/status`,
    null,
    { params: { status } }
  );
  return response.data;
};

export const deleteBooking = async (id: number): Promise<void> => {
  await API.delete(`/bookings/${id}`);
};

export const getTickets = async (): Promise<Ticket[]> => {
  const response = await API.get("/tickets");
  return response.data;
};

export const createTicket = async (
  ticket: TicketCreate
): Promise<Ticket> => {
  const response = await API.post("/tickets", ticket);
  return response.data;
};

export const updateTicketStatus = async (
  id: number,
  status: string
): Promise<Ticket> => {
  const response = await API.patch(
    `/tickets/${id}/status`,
    null,
    { params: { status } }
  );
  return response.data;
};

export const deleteTicket = async (id: number): Promise<void> => {
  await API.delete(`/tickets/${id}`);
};
