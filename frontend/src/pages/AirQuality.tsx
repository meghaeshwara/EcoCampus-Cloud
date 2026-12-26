
import { useEffect, useMemo, useState } from 'react'
import {
  Activity,
  Wind,
  Droplets,
  Thermometer,
  Plus,
  Trash2,
  RefreshCw,
  AlertCircle,
} from 'lucide-react'
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts'

import {
  getAirQualityReadings,
  createAirQualityReading,
  deleteAirQualityReading,
  type AirQualityReading,
  type AirQualityCreate,
} from '../services/airQualityApi'

const emptyForm: AirQualityCreate = {
  location: '',
  pm25: 0,
  pm10: 0,
  co2: 0,
  temperature: 25,
  humidity: 50,
}

export default function AirQuality() {
  const [readings, setReadings] = useState<AirQualityReading[]>([])
  const [form, setForm] = useState<AirQualityCreate>(emptyForm)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const loadReadings = async () => {
    try {
      const data = await getAirQualityReadings()
      setReadings(data)
    } catch {
      setError('Unable to load air quality data. Check that the backend is running on port 8002.')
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

  const updateField = (field: keyof AirQualityCreate, value: string) => {
    setForm((previous) => ({
      ...previous,
      [field]: field === 'location' ? value : Number(value),
    }))
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSaving(true)
    setError('')
    setSuccess('')

    try {
      await createAirQualityReading(form)
      setForm(emptyForm)
      setSuccess('Air quality reading added successfully.')
      await loadReadings()
    } catch {
      setError('Could not save the reading. Please check your entries and backend.')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this reading?')) return

    try {
      setError('')
      await deleteAirQualityReading(id)
      setReadings((previous) => previous.filter((item) => item.id !== id))
      setSuccess('Reading deleted successfully.')
    } catch {
      setError('Could not delete this reading.')
    }
  }

  const average = useMemo(() => {
    if (!readings.length) {
      return { pm25: 0, pm10: 0, co2: 0, temperature: 0, humidity: 0 }
    }

    const total = readings.reduce(
      (sum, item) => ({
        pm25: sum.pm25 + item.pm25,
        pm10: sum.pm10 + item.pm10,
        co2: sum.co2 + item.co2,
        temperature: sum.temperature + item.temperature,
        humidity: sum.humidity + item.humidity,
      }),
      { pm25: 0, pm10: 0, co2: 0, temperature: 0, humidity: 0 }
    )

    return {
      pm25: total.pm25 / readings.length,
      pm10: total.pm10 / readings.length,
      co2: total.co2 / readings.length,
      temperature: total.temperature / readings.length,
      humidity: total.humidity / readings.length,
    }
  }, [readings])

  const metrics = [
    { label: 'Average PM2.5', value: average.pm25.toFixed(1), unit: 'µg/m³', icon: Wind },
    { label: 'Average PM10', value: average.pm10.toFixed(1), unit: 'µg/m³', icon: Activity },
    { label: 'Average CO₂', value: average.co2.toFixed(0), unit: 'ppm', icon: Activity },
    { label: 'Temperature', value: average.temperature.toFixed(1), unit: '°C', icon: Thermometer },
    { label: 'Humidity', value: average.humidity.toFixed(1), unit: '%', icon: Droplets },
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Air Quality & Environment</h1>
          <p className="mt-1 text-sm text-slate-500">
            Monitor environmental conditions across campus buildings.
          </p>
        </div>

        <button
          onClick={() => {
            setLoading(true)
            loadReadings()
          }}
          className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-700">
          <AlertCircle size={18} /> {error}
        </div>
      )}

      {success && (
        <div className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">
          {success}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {metrics.map((metric) => {
          const Icon = metric.icon
          return (
            <div key={metric.label} className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">{metric.label}</p>
                <Icon size={20} className="text-emerald-600" />
              </div>
              <p className="mt-3 text-2xl font-bold text-slate-800">
                {metric.value}
                <span className="ml-1 text-sm font-normal text-slate-500">{metric.unit}</span>
              </p>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <section className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm xl:col-span-2">
          <h2 className="mb-5 text-lg font-semibold text-slate-800">
            Environmental Readings
          </h2>

          <div className="h-72">
            {readings.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={[...readings].reverse()}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="location" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="pm25" name="PM2.5" stroke="#0d9488" strokeWidth={2} />
                  <Line type="monotone" dataKey="pm10" name="PM10" stroke="#2563eb" strokeWidth={2} />
                  <Line type="monotone" dataKey="co2" name="CO₂" stroke="#d97706" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-slate-400">
                {loading ? 'Loading readings...' : 'No readings available yet.'}
              </div>
            )}
          </div>
        </section>

        <section className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-slate-800">Add New Reading</h2>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-600">Location</label>
              <input
                required
                value={form.location}
                onChange={(e) => updateField('location', e.target.value)}
                placeholder="e.g. Library"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-emerald-500"
              />
            </div>

            {([
              ['pm25', 'PM2.5 (µg/m³)'],
              ['pm10', 'PM10 (µg/m³)'],
              ['co2', 'CO₂ (ppm)'],
              ['temperature', 'Temperature (°C)'],
              ['humidity', 'Humidity (%)'],
            ] as const).map(([field, label]) => (
              <div key={field}>
                <label className="mb-1 block text-sm font-medium text-slate-600">{label}</label>
                <input
                  required
                  type="number"
                  step="any"
                  min={field === 'temperature' ? undefined : 0}
                  max={field === 'humidity' ? 100 : undefined}
                  value={form[field]}
                  onChange={(e) => updateField(field, e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-emerald-500"
                />
              </div>
            ))}

            <button
              type="submit"
              disabled={saving}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
            >
              <Plus size={17} />
              {saving ? 'Saving...' : 'Add Reading'}
            </button>
          </form>
        </section>
      </div>

      <section className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm">
        <div className="border-b border-slate-100 p-5">
          <h2 className="text-lg font-semibold text-slate-800">Reading History</h2>
          <p className="mt-1 text-sm text-slate-500">
            {readings.length} recorded reading(s)
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3">Location</th>
                <th className="px-5 py-3">PM2.5</th>
                <th className="px-5 py-3">PM10</th>
                <th className="px-5 py-3">CO₂</th>
                <th className="px-5 py-3">Temp.</th>
                <th className="px-5 py-3">Humidity</th>
                <th className="px-5 py-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {readings.map((reading) => (
                <tr key={reading.id} className="hover:bg-slate-50">
                  <td className="px-5 py-3 font-medium text-slate-800">{reading.location}</td>
                  <td className="px-5 py-3">{reading.pm25}</td>
                  <td className="px-5 py-3">{reading.pm10}</td>
                  <td className="px-5 py-3">{reading.co2}</td>
                  <td className="px-5 py-3">{reading.temperature}°C</td>
                  <td className="px-5 py-3">{reading.humidity}%</td>
                  <td className="px-5 py-3">
                    <button
                      onClick={() => handleDelete(reading.id)}
                      className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                      title="Delete reading"
                    >
                      <Trash2 size={17} />
                    </button>
                  </td>
                </tr>
              ))}

              {!loading && readings.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-8 text-center text-slate-400">
                    No readings found. Add your first reading above.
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
