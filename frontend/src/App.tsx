
import { useState } from 'react'
import type { LucideIcon } from 'lucide-react'
import {
  LayoutDashboard, Zap, Wind, CalendarDays,
  Ticket, Settings, Search, Bell, ChevronDown,
  Menu, Leaf, Building2, Activity, Plus,
} from 'lucide-react'

import {
  AreaChart, Area, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts'

import EnergyManagement from './pages/EnergyManagement'
import AirQuality from './pages/AirQuality'
import FacilityBooking from "./pages/FacilityBooking";
import MaintenanceTickets from "./pages/MaintenanceTickets";

const menuItems = [
  { name: 'Dashboard', icon: LayoutDashboard },
  { name: 'Energy Management', icon: Zap },
  { name: 'Air Quality', icon: Wind },
  { name: 'Facility Booking', icon: CalendarDays },
  { name: 'Maintenance Tickets', icon: Ticket },
]

const energyData = [
  { day: 'Mon', usage: 420 },
  { day: 'Tue', usage: 380 },
  { day: 'Wed', usage: 510 },
  { day: 'Thu', usage: 460 },
  { day: 'Fri', usage: 570 },
  { day: 'Sat', usage: 340 },
  { day: 'Sun', usage: 390 },
]

function App() {
  const [activePage, setActivePage] = useState('Dashboard')
  const [mobileMenu, setMobileMenu] = useState(false)

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-30 flex w-64 flex-col bg-[#102a43] text-white transition-transform lg:translate-x-0 ${
        mobileMenu ? 'translate-x-0' : '-translate-x-full'
      }`}>

        <div className="flex h-20 items-center gap-3 border-b border-white/10 px-6">
          <div className="rounded-xl bg-teal-400 p-2 text-[#102a43]">
            <Leaf size={25} />
          </div>
          <div>
            <h1 className="text-xl font-bold">EcoCampus</h1>
            <p className="text-[10px] tracking-[2px] text-slate-300">
              SMART CAMPUS CLOUD
            </p>
          </div>
        </div>

        <div className="px-4 pt-8">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-slate-400">
            Main Menu
          </p>

          <nav className="space-y-2">
            {menuItems.map(({ name, icon: Icon }) => (
              <button
                key={name}
                onClick={() => {
                  setActivePage(name)
                  setMobileMenu(false)
                }}
                className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-sm transition ${
                  activePage === name
                    ? 'bg-blue-600 font-semibold text-white'
                    : 'text-slate-300 hover:bg-white/10'
                }`}
              >
                <Icon size={19} />
                {name}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-auto border-t border-white/10 p-4">
          <button
            onClick={() => setActivePage('Settings')}
            className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm text-slate-300 hover:bg-white/10"
          >
            <Settings size={19} /> Settings
          </button>

          <div className="mt-3 flex items-center gap-3 rounded-lg bg-white/5 p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-400 font-bold text-slate-900">
              A
            </div>
            <div>
              <p className="text-sm font-semibold">Campus Admin</p>
              <p className="text-xs text-slate-400">Administrator</p>
            </div>
          </div>
        </div>
      </aside>

      {mobileMenu && (
        <button
          aria-label="Close navigation"
          onClick={() => setMobileMenu(false)}
          className="fixed inset-0 z-20 bg-black/40 lg:hidden"
        />
      )}

      {/* Main area */}
      <div className="min-h-screen lg:pl-64">

        {/* Header */}
        <header className="sticky top-0 z-10 flex h-20 items-center justify-between border-b border-slate-200 bg-white px-5 md:px-8">

          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenu(true)}
              className="rounded-lg p-2 hover:bg-slate-100 lg:hidden"
            >
              <Menu size={22} />
            </button>

            <div>
              <h2 className="font-semibold text-slate-800">
                {activePage}
              </h2>
              <p className="hidden text-xs text-slate-500 sm:block">
                EcoCampus Management Portal
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 md:flex">
              <Search size={17} className="text-slate-400" />
              <input
                placeholder="Search..."
                className="w-32 bg-transparent text-sm outline-none"
              />
            </div>

            <button className="relative rounded-lg p-2 hover:bg-slate-100">
              <Bell size={20} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
            </button>

            <button className="flex items-center gap-2 rounded-lg p-2 hover:bg-slate-100">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                A
              </div>
              <ChevronDown size={15} />
            </button>
          </div>
        </header>

        {/* Dashboard content */}
        <main className="mx-auto max-w-[1600px] p-5 md:p-8">

          {activePage === 'Dashboard' ? (
            <>
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="mb-2 text-sm text-slate-500">
                    Workspace / Overview
                  </p>
                  <h1 className="text-2xl font-bold text-slate-900 md:text-3xl">
                    Campus Overview
                  </h1>
                  <p className="mt-2 text-sm text-slate-500">
                    Monitor campus resources and daily operations.
                  </p>
                </div>

                <button className="flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-800">
                  <Plus size={18} /> Generate Report
                </button>
              </div>

              {/* Summary cards */}
              <div className="mb-7 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                <MetricCard
                  title="Energy Consumption"
                  value="2,450 kWh"
                  detail="Weekly demonstration total"
                  icon={Zap}
                  color="blue"
                />
                <MetricCard
                  title="Average CO₂"
                  value="620 ppm"
                  detail="Example sensor reading"
                  icon={Wind}
                  color="teal"
                />
                <MetricCard
                  title="Facility Bookings"
                  value="24"
                  detail="Example reservation count"
                  icon={CalendarDays}
                  color="violet"
                />
                <MetricCard
                  title="Open Tickets"
                  value="08"
                  detail="Example maintenance count"
                  icon={Ticket}
                  color="amber"
                />
              </div>

              {/* Charts */}
              <div className="mb-7 grid grid-cols-1 gap-6 xl:grid-cols-3">

                <section className="rounded-xl border border-slate-200 bg-white p-5 xl:col-span-2">
                  <h3 className="font-bold text-slate-900">
                    Energy Consumption Trends
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Weekly energy usage · kWh
                  </p>

                  <div className="mt-6 h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={energyData}>
                        <defs>
                          <linearGradient id="energyGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#2563eb" stopOpacity={0.3} />
                            <stop offset="100%" stopColor="#2563eb" stopOpacity={0} />
                          </linearGradient>
                        </defs>

                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                        <XAxis dataKey="day" axisLine={false} tickLine={false} />
                        <YAxis axisLine={false} tickLine={false} />
                        <Tooltip />

                        <Area
                          type="monotone"
                          dataKey="usage"
                          stroke="#2563eb"
                          strokeWidth={3}
                          fill="url(#energyGradient)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>

                  <p className="mt-3 text-xs text-amber-700">
                    Demonstration data — live API integration is not yet enabled.
                  </p>
                </section>

                <section className="rounded-xl border border-slate-200 bg-white p-5">
                  <h3 className="font-bold text-slate-900">
                    Environmental Monitoring
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Example environmental indicators
                  </p>

                  <div className="mt-8 space-y-7">
                    <EnvironmentItem label="CO₂ Concentration" value="620 ppm" percent={62} />
                    <EnvironmentItem label="Temperature" value="27.5 °C" percent={70} />
                    <EnvironmentItem label="Humidity" value="60%" percent={60} />
                  </div>

                  <p className="mt-7 text-xs text-amber-700">
                    Demonstration values — not live sensor data.
                  </p>
                </section>
              </div>

              {/* Operational sections */}
              <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
                <section className="rounded-xl border border-slate-200 bg-white p-5">
                  <h3 className="mb-5 font-bold text-slate-900">
                    Campus Resource Management
                  </h3>

                  <ActivityItem
                    icon={Building2}
                    title="Facility Reservations"
                    subtitle="Manage rooms and campus spaces"
                    status="Booking"
                  />
                  <ActivityItem
                    icon={Activity}
                    title="Energy Monitoring"
                    subtitle="Track building energy consumption"
                    status="Monitoring"
                  />
                  <ActivityItem
                    icon={Wind}
                    title="Environmental Monitoring"
                    subtitle="Review air quality sensor data"
                    status="Monitoring"
                  />
                </section>

                <section className="rounded-xl border border-slate-200 bg-white p-5">
                  <h3 className="mb-5 font-bold text-slate-900">
                    Maintenance Overview
                  </h3>

                  <ActivityItem
                    icon={Ticket}
                    title="Maintenance Requests"
                    subtitle="Create and track facility issues"
                    status="Tickets"
                  />
                  <ActivityItem
                    icon={Settings}
                    title="Facility Operations"
                    subtitle="Manage campus maintenance"
                    status="Operations"
                  />
                  <ActivityItem
                    icon={Activity}
                    title="Platform Status"
                    subtitle="Monitor application services"
                    status="Services"
                  />
                </section>
              </div>
            </>
            ) : activePage === 'Energy Management' ? (
            <EnergyManagement />
          ) : activePage === 'Air Quality' ? (
            <AirQuality />
          ): activePage === 'Facility Booking' ? (
            <FacilityBooking />
          ) : activePage === 'Maintenance Tickets' ? (
            <MaintenanceTickets />  
          ) : (
            <section className="rounded-xl border border-slate-200 bg-white p-8">
              <p className="text-sm text-blue-700">EcoCampus Workspace</p>
              <h1 className="mt-2 text-2xl font-bold">{activePage}</h1>
              <p className="mt-3 text-sm text-slate-500">
                This module will be implemented and connected to its backend service in the next development stages.
              </p>
            </section>
          )}

          <footer className="mt-10 border-t border-slate-200 pt-5 text-xs text-slate-500">
            © 2026 EcoCampus Cloud · Smart Campus Resource Management Platform
          </footer>
        </main>
      </div>
    </div>
  )
}

function MetricCard({
  title,
  value,
  detail,
  icon: Icon,
  color,
}: {
  title: string
  value: string
  detail: string
  icon: LucideIcon
  color: 'blue' | 'teal' | 'violet' | 'amber'
}) {
    const styles: Record<string, string> = {
    blue: 'bg-blue-50 text-blue-700',
    teal: 'bg-teal-50 text-teal-700',
    violet: 'bg-violet-50 text-violet-700',
    amber: 'bg-amber-50 text-amber-700',
  }

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">{title}</p>
        <div className={`rounded-lg p-3 ${styles[color]}`}>
          <Icon size={20} />
        </div>
      </div>
      <h3 className="mt-5 text-2xl font-bold text-slate-900">{value}</h3>
      <p className="mt-2 text-xs text-slate-500">{detail}</p>
    </section>
  )
}

function EnvironmentItem({
  label,
  value,
  percent,
}: {
  label: string
  value: string
  percent: number
}) {
  return (
    <div>
      <div className="mb-2 flex justify-between text-sm">
        <span className="text-slate-600">{label}</span>
        <strong>{value}</strong>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-teal-500"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}

function ActivityItem({
  icon: Icon,
  title,
  subtitle,
  status,
}: {
  icon: LucideIcon
  title: string
  subtitle: string
  status: string
}) {
  return (
    <div className="flex items-center gap-3 border-b border-slate-100 py-4 last:border-0">
      <div className="rounded-lg bg-blue-50 p-3 text-blue-700">
        <Icon size={19} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-slate-800">{title}</p>
        <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
      </div>
      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
        {status}
      </span>
    </div>
  )
}


export default App