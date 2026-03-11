import { useState, useEffect, useCallback } from 'react'
import axios from 'axios'
import Header from './components/Header'
import RouteSelector from './components/RouteSelector'
import ScheduleTable from './components/ScheduleTable'
import StatusBar from './components/StatusBar'

// The 6 predefined bus/train routes
const ROUTES = [
  { id: 1, name: 'Route 101', label: '🚌 Route 101 — City Centre ↔ Airport' },
  { id: 2, name: 'Route 202', label: '🚌 Route 202 — Mall ↔ University' },
  { id: 3, name: 'Route 303', label: '🚇 Route 303 — North Station ↔ South Terminal' },
  { id: 4, name: 'Route 404', label: '🚌 Route 404 — Old Town ↔ Tech Park' },
  { id: 5, name: 'Route 505', label: '🚇 Route 505 — Harbour ↔ Stadium' },
  { id: 6, name: 'Route 606', label: '🚌 Route 606 — Hospital ↔ Market Street' },
]

// Maps a fetched todo id → a schedule entry (deterministic, local mapping)
function buildSchedule(todos, routeId) {
  const now = new Date()
  const baseMinute = now.getMinutes()
  const baseHour = now.getHours()

  // Take 8 todos per route (each route's 8 entries differ by offset)
  const offset = (routeId - 1) * 8
  const slice = todos.slice(offset, offset + 8)

  return slice.map((todo, i) => {
    // Space departures every 7–15 minutes from now
    const minutesAhead = (i + 1) * 8 + (todo.id % 7)
    const depDate = new Date(now.getTime() + minutesAhead * 60000)
    const hours = depDate.getHours().toString().padStart(2, '0')
    const mins = depDate.getMinutes().toString().padStart(2, '0')
    const time = `${hours}:${mins}`

    const stops = ['Main Terminal', 'City Centre', 'North Park', 'Library', 'Station Road', 'Final Stop']
    const stop = stops[i % stops.length]
    const delayed = !todo.completed && todo.id % 5 === 0
    const status = delayed ? 'Delayed' : todo.completed ? 'On Time' : 'Scheduled'
    const platform = `P${(todo.id % 4) + 1}`

    return { id: todo.id, time, stop, status, platform, minutesAhead }
  })
}

export default function App() {
  const [routes] = useState(ROUTES)
  const [selectedRoute, setSelectedRoute] = useState(ROUTES[0])
  const [schedule, setSchedule] = useState([])
  const [lastUpdated, setLastUpdated] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [autoRefresh, setAutoRefresh] = useState(true)

  const fetchSchedule = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await axios.get('https://jsonplaceholder.typicode.com/todos')
      const built = buildSchedule(res.data, selectedRoute.id)
      setSchedule(built)
      setLastUpdated(new Date())
    } catch (err) {
      setError('Failed to fetch schedule. Check your connection.')
    } finally {
      setLoading(false)
    }
  }, [selectedRoute.id])

  // Fetch whenever route changes
  useEffect(() => {
    fetchSchedule()
  }, [fetchSchedule])

  // Auto-refresh every 30 seconds
  useEffect(() => {
    if (!autoRefresh) return
    const interval = setInterval(() => {
      fetchSchedule()
    }, 30000)
    return () => clearInterval(interval)
  }, [autoRefresh, fetchSchedule])

  // Derived: next arriving = entry with least minutesAhead
  const nextArriving = schedule.length > 0
    ? schedule.reduce((a, b) => (a.minutesAhead < b.minutesAhead ? a : b))
    : null

  return (
    <div className="min-h-screen bg-slate-900">
      <Header
        autoRefresh={autoRefresh}
        onToggleAutoRefresh={() => setAutoRefresh(prev => !prev)}
        onRefresh={fetchSchedule}
        loading={loading}
      />

      <main className="max-w-6xl mx-auto px-6 py-8 space-y-6">
        {/* Status Bar */}
        <StatusBar
          lastUpdated={lastUpdated}
          nextArriving={nextArriving}
          selectedRoute={selectedRoute}
          loading={loading}
          autoRefresh={autoRefresh}
        />

        {/* Route Selector */}
        <RouteSelector
          routes={routes}
          selectedRoute={selectedRoute}
          onSelect={(route) => setSelectedRoute(route)}
        />

        {/* Error */}
        {error && (
          <div className="bg-red-900/40 border border-red-500/50 text-red-300 px-5 py-4 rounded-2xl flex items-center gap-3">
            <span className="text-xl">⚠️</span>
            <span>{error}</span>
          </div>
        )}

        {/* Schedule Table */}
        <ScheduleTable
          schedule={schedule}
          nextArrivingId={nextArriving?.id}
          loading={loading}
        />
      </main>
    </div>
  )
}
