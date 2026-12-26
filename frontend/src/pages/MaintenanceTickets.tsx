
import { useEffect, useState } from "react";
import {
  Plus,
  Trash2,
  RefreshCw,
  Wrench,
  ClipboardList,
} from "lucide-react";

import {
  getTickets,
  createTicket,
  updateTicketStatus,
  deleteTicket,
  type Ticket,
} from "../services/bookingApi";

export default function MaintenanceTickets() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "Medium",
  });

  const loadTickets = async () => {
    try {
      const data = await getTickets();
      setTickets(data);
    } catch {
      setError("Unable to load maintenance tickets. Check whether the booking service is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const initializeTickets = async () => {
      await loadTickets();
    };

    void initializeTickets();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setError("");
      setSuccess("");

      await createTicket(form);

      setForm({
        title: "",
        description: "",
        priority: "Medium",
      });

      setSuccess("Maintenance ticket created successfully!");
      await loadTickets();
    } catch {
      setError("Unable to create ticket. Please check the entered details.");
    }
  };

  const handleStatusChange = async (id: number, status: string) => {
    try {
      setError("");
      setSuccess("");

      await updateTicketStatus(id, status);
      setSuccess("Ticket status updated successfully!");
      await loadTickets();
    } catch {
      setError("Unable to update ticket status.");
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this ticket?")) {
      return;
    }

    try {
      setError("");
      setSuccess("");

      await deleteTicket(id);
      setSuccess("Ticket deleted successfully!");
      await loadTickets();
    } catch {
      setError("Unable to delete ticket.");
    }
  };

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  const openCount = tickets.filter(
    (ticket) => ticket.status === "Open"
  ).length;

  const progressCount = tickets.filter(
    (ticket) => ticket.status === "In Progress"
  ).length;

  const resolvedCount = tickets.filter(
    (ticket) => ticket.status === "Resolved"
  ).length;

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-3">
          <Wrench className="text-blue-600" size={28} />
          <h1 className="text-2xl font-bold text-slate-800">
            Maintenance Tickets
          </h1>
        </div>

        <p className="mt-1 text-sm text-slate-500">
          Report campus maintenance issues and track their resolution.
        </p>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {success && (
        <div className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700">
          {success}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Open Tickets</p>
          <p className="mt-2 text-3xl font-bold text-orange-600">
            {openCount}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">In Progress</p>
          <p className="mt-2 text-3xl font-bold text-blue-600">
            {progressCount}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Resolved Tickets</p>
          <p className="mt-2 text-3xl font-bold text-green-600">
            {resolvedCount}
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-slate-800">
          <Plus size={19} />
          Create Maintenance Ticket
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Issue Title
            </label>

            <input
              className={inputClass}
              placeholder="Air Conditioner Not Working"
              value={form.title}
              onChange={(e) =>
                setForm({ ...form, title: e.target.value })
              }
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Description
            </label>

            <textarea
              className={inputClass}
              rows={4}
              placeholder="Describe the maintenance issue..."
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Priority
            </label>

            <select
              className={inputClass}
              value={form.priority}
              onChange={(e) =>
                setForm({ ...form, priority: e.target.value })
              }
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
          >
            <Plus size={18} />
            Submit Ticket
          </button>
        </form>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-800">
            <ClipboardList size={20} />
            Maintenance Records
          </h2>

          <button
            onClick={loadTickets}
            className="flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"
          >
            <RefreshCw size={15} />
            Refresh
          </button>
        </div>

        {loading ? (
          <p className="py-6 text-center text-sm text-slate-500">
            Loading maintenance tickets...
          </p>
        ) : tickets.length === 0 ? (
          <p className="py-6 text-center text-sm text-slate-500">
            No maintenance tickets found.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="px-3 py-3">Issue</th>
                  <th className="px-3 py-3">Description</th>
                  <th className="px-3 py-3">Priority</th>
                  <th className="px-3 py-3">Status</th>
                  <th className="px-3 py-3">Actions</th>
                </tr>
              </thead>

              <tbody>
                {tickets.map((ticket) => (
                  <tr
                    key={ticket.id}
                    className="border-b border-slate-100"
                  >
                    <td className="px-3 py-3 font-medium text-slate-800">
                      {ticket.title}
                    </td>

                    <td className="max-w-xs px-3 py-3 text-slate-600">
                      {ticket.description}
                    </td>

                    <td className="px-3 py-3">
                      <span
                        className={`rounded-full px-2 py-1 text-xs font-medium ${
                          ticket.priority === "High"
                            ? "bg-red-100 text-red-700"
                            : ticket.priority === "Low"
                            ? "bg-slate-100 text-slate-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {ticket.priority}
                      </span>
                    </td>

                    <td className="px-3 py-3">
                      <select
                        value={ticket.status}
                        onChange={(e) =>
                          handleStatusChange(ticket.id, e.target.value)
                        }
                        className="rounded-md border border-slate-300 px-2 py-1"
                      >
                        <option value="Open">Open</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                      </select>
                    </td>

                    <td className="px-3 py-3">
                      <button
                        onClick={() => handleDelete(ticket.id)}
                        className="rounded-md p-2 text-red-600 hover:bg-red-50"
                        title="Delete ticket"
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
