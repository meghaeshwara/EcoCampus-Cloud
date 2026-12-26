
import { useEffect, useState } from "react";
import {
  CalendarDays,
  Plus,
  Trash2,
  RefreshCw,
} from "lucide-react";
import {
  getBookings,
  createBooking,
  updateBookingStatus,
  deleteBooking,
  type Booking,
} from "../services/bookingApi";

export default function FacilityBooking() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    facility: "",
    booked_by: "",
    booking_date: "",
    start_time: "",
    end_time: "",
  });

  const loadBookings = async () => {
    try {
      const data = await getBookings();
      setBookings(data);
    } catch {
      setError("Unable to load bookings. Check whether the booking service is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const initializeBookings = async () => {
      await loadBookings();
    };

    void initializeBookings();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setError("");
      await createBooking(form);

      setForm({
        facility: "",
        booked_by: "",
        booking_date: "",
        start_time: "",
        end_time: "",
      });

      await loadBookings();
    } catch {
      setError("Unable to create booking. Please check the entered details.");
    }
  };

  const handleStatusChange = async (id: number, status: string) => {
    try {
      setError("");
      await updateBookingStatus(id, status);
      await loadBookings();
    } catch {
      setError("Unable to update booking status.");
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this booking?")) {
      return;
    }

    try {
      setError("");
      await deleteBooking(id);
      await loadBookings();
    } catch {
      setError("Unable to delete booking.");
    }
  };

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-3">
          <CalendarDays className="text-blue-600" size={28} />
          <h1 className="text-2xl font-bold text-slate-800">
            Facility Booking
          </h1>
        </div>
        <p className="mt-1 text-sm text-slate-500">
          Reserve campus facilities and manage booking requests.
        </p>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-slate-800">
          Create New Booking
        </h2>

        <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Facility Name
            </label>
            <input
              className={inputClass}
              placeholder="Conference Room A"
              value={form.facility}
              onChange={(e) =>
                setForm({ ...form, facility: e.target.value })
              }
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Booked By
            </label>
            <input
              className={inputClass}
              placeholder="Student or Staff Name"
              value={form.booked_by}
              onChange={(e) =>
                setForm({ ...form, booked_by: e.target.value })
              }
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Booking Date
            </label>
            <input
              type="date"
              className={inputClass}
              value={form.booking_date}
              onChange={(e) =>
                setForm({ ...form, booking_date: e.target.value })
              }
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Start Time
            </label>
            <input
              type="time"
              className={inputClass}
              value={form.start_time}
              onChange={(e) =>
                setForm({ ...form, start_time: e.target.value })
              }
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              End Time
            </label>
            <input
              type="time"
              className={inputClass}
              value={form.end_time}
              onChange={(e) =>
                setForm({ ...form, end_time: e.target.value })
              }
              required
            />
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
            >
              <Plus size={18} />
              Create Booking
            </button>
          </div>
        </form>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-800">
            Booking Records
          </h2>

          <button
            onClick={loadBookings}
            className="flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"
          >
            <RefreshCw size={15} />
            Refresh
          </button>
        </div>

        {loading ? (
          <p className="py-6 text-center text-sm text-slate-500">
            Loading bookings...
          </p>
        ) : bookings.length === 0 ? (
          <p className="py-6 text-center text-sm text-slate-500">
            No bookings found. Create your first booking above.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="px-3 py-3">Facility</th>
                  <th className="px-3 py-3">Booked By</th>
                  <th className="px-3 py-3">Date</th>
                  <th className="px-3 py-3">Time</th>
                  <th className="px-3 py-3">Status</th>
                  <th className="px-3 py-3">Actions</th>
                </tr>
              </thead>

              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking.id} className="border-b border-slate-100">
                    <td className="px-3 py-3 font-medium text-slate-800">
                      {booking.facility}
                    </td>
                    <td className="px-3 py-3">{booking.booked_by}</td>
                    <td className="px-3 py-3">{booking.booking_date}</td>
                    <td className="px-3 py-3">
                      {booking.start_time} - {booking.end_time}
                    </td>
                    <td className="px-3 py-3">
                      <select
                        value={booking.status}
                        onChange={(e) =>
                          handleStatusChange(booking.id, e.target.value)
                        }
                        className="rounded-md border border-slate-300 px-2 py-1"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Approved">Approved</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </td>
                    <td className="px-3 py-3">
                      <button
                        onClick={() => handleDelete(booking.id)}
                        className="rounded-md p-2 text-red-600 hover:bg-red-50"
                        title="Delete booking"
                      >
                        <Trash2 size={17} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
