
import { useEffect, useState } from 'react'
import {
  Zap,
  Plus,
  RefreshCw,
  Building2,
  Activity,
  Gauge,
  Trash2,
} from 'lucide-react'
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts'

import {
  getEnergyReadings,
  createEnergyReading,
  deleteEnergyReading,
  type EnergyReading,
} from '../services/energyApi'

export default function EnergyManagement() {
  const [readings, setReadings] = useState<EnergyReading[]>([])
  const [building, setBuilding] = useState('')
  const [room, setRoom] = useState('')
  const [consumption, setConsumption] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const loadReadings = async () => {
    try {
      const data = await getEnergyReadings()
      setReadings(data)
    } catch {
      setError('Unable to load energy readings. Please check the backend.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const initializeReadings = async () => {
      await loadReadings()
    }

    void initializeReadings()
  }, [])

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const value = Number(consumption)

    if (!building.trim() || !room.trim() || !Number.isFinite(value) || value <= 0) {
      setError('Please enter valid building, room and consumption values.')
      return
    }

    try {
      setSaving(true)
      setError('')
      setSuccess('')

      await createEnergyReading({
        building: building.trim(),
        room: room.trim(),
        consumption: value,
      })

      setBuilding('')
      setRoom('')
      setConsumption('')
      setSuccess('Energy reading added successfully.')

      await loadReadings()
    } catch {
      setError('Could not save the reading. Please try again.')
    } finally {
      setSaving(false)
    }
  }

const handleDelete = async (readingId: number) => {
  const confirmed = window.confirm(
    `Are you sure you want to delete reading #${readingId}?`
  )

  if (!confirmed) return

  try {
    setError('')
    setSuccess('')

    await deleteEnergyReading(readingId)

    setSuccess(`Reading #${readingId} deleted successfully.`)

    await loadReadings()
  } catch {
    setError('Unable to delete this reading. Please try again.')
  }
}

  const totalConsumption = readings.reduce(
    (total, reading) => total + reading.consumption,
    0
  )

  const averageConsumption =
    readings.length > 0 ? totalConsumption / readings.length : 0

  const chartData = readings.map((reading) => ({
    name: `#${reading.id}`,
    consumption: reading.consumption,
  }))

  return (
    <div className="space-y-7">

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500">Workspace / Energy</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Energy Management
          </h1>
          <p className="mt-1 text-slate-500">
            Monitor and manage campus electricity consumption.
          </p>
        </div>

        <button
          onClick={loadReadings}
          className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          <RefreshCw size={17} />
          Refresh data
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {success && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
          {success}
        </div>
      )}

      {/* Summary cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

        <SummaryCard
          title="Total Recorded Consumption"
          value={`${totalConsumption.toLocaleString(undefined, {
            maximumFractionDigits: 2,
          })} kWh`}
          subtitle="Sum of recorded readings"
          icon={<Zap size={23} />}
        />

        <SummaryCard
          title="Average Consumption"
          value={`${averageConsumption.toFixed(2)} kWh`}
          subtitle="Average per recorded reading"
          icon={<Gauge size={23} />}
        />

        <SummaryCard
          title="Total Readings"
          value={String(readings.length)}
          subtitle="Records stored in the database"
          icon={<Activity size={23} />}
        />
      </div>

      {/* Chart */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-bold text-slate-800">
          Energy Consumption Trends
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Consumption by recorded reading · kWh
        </p>

        <div className="mt-6 h-72">
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="energyGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="consumption"
                  stroke="#2563eb"
                  strokeWidth={3}
                  fill="url(#energyGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-slate-400">
              {loading ? 'Loading energy data...' : 'No readings available yet. Add your first reading below.'}
            </div>
          )}
        </div>
      </section>

      {/* Add reading form */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
            <Plus size={22} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800">
              Add Energy Reading
            </h2>
            <p className="text-sm text-slate-500">
              Record a new campus electricity measurement.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 md:grid-cols-3">

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Building
            </label>
            <input
              value={building}
              onChange={(event) => setBuilding(event.target.value)}
              placeholder="e.g. Block-A"
              required
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Room
            </label>
            <input
              value={room}
              onChange={(event) => setRoom(event.target.value)}
              placeholder="e.g. Room-101"
              required
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Consumption (kWh)
            </label>
            <input
              type="number"
              min="0.01"
              step="any"
              value={consumption}
              onChange={(event) => setConsumption(event.target.value)}
              placeholder="e.g. 45.5"
              required
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="md:col-span-3">
            <button
              type="submit"
              disabled={saving}
              className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Plus size={18} />
              {saving ? 'Saving...' : 'Save Energy Reading'}
            </button>
          </div>
        </form>
      </section>

      {/* Readings table */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 p-6">
          <h2 className="text-lg font-bold text-slate-800">
            Energy Reading Records
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Live records retrieved from your Energy Management API.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-6 py-4 font-semibold">Reading ID</th>
                <th className="px-6 py-4 font-semibold">Building</th>
                <th className="px-6 py-4 font-semibold">Room</th>
                <th className="px-6 py-4 font-semibold">Consumption</th>
                <th className="px-6 py-4 font-semibold">Timestamp</th>
                <th className="px-6 py-4 font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {readings.map((reading) => (
                <tr key={reading.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4">
                        <button
                        onClick={() => handleDelete(reading.id)}
                        className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
                        title={`Delete reading ${reading.id}`}
                        >
                        <Trash2 size={16} />
                        Delete
                        </button>
                    </td>
                  <td className="px-6 py-4 font-medium text-slate-800">
                    #{reading.id}
                  </td>
                  <td className="px-6 py-4 text-slate-600">
                    <span className="flex items-center gap-2">
                      <Building2 size={16} />
                      {reading.building}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{reading.room}</td>
                  <td className="px-6 py-4 font-semibold text-slate-800">
                    {reading.consumption} kWh
                  </td>
                  <td className="px-6 py-4 text-slate-500">
                    {reading.timestamp
                      ? new Date(reading.timestamp).toLocaleString()
                      : 'Not provided'}
                  </td>
                </tr>
              ))}

              {!loading && readings.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-10 text-center text-slate-400">
                    No energy readings found. Add your first reading above.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

function SummaryCard({
  title,
  value,
  subtitle,
  icon,
}: {
  title: string
  value: string
  subtitle: string
  icon: React.ReactNode
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-slate-500">{title}</p>
        <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
          {icon}
        </div>
      </div>
      <p className="text-2xl font-bold text-slate-900">{value}</p>
      <p className="mt-2 text-xs text-slate-500">{subtitle}</p>
    </div>
  )
}
