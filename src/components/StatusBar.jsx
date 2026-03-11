import StatCard from './StatCard'

export default function StatusBar({ lastUpdated, nextArriving, selectedRoute, loading, autoRefresh }) {
  const formatTime = (date) => {
    if (!date) return '—'
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {/* Selected Route */}
      <StatCard
        icon="🗺️"
        label="Active Route"
        value={selectedRoute.name}
        sub={selectedRoute.label.split('—')[1]?.trim()}
        colorClass="bg-gradient-to-br from-blue-900/60 to-indigo-900/60 border border-blue-700/40 text-blue-300"
      />

      {/* Next Arriving */}
      <div className={`border rounded-2xl px-5 py-4 transition-all duration-300 ${
        nextArriving
          ? 'bg-gradient-to-br from-green-900/60 to-emerald-900/60 border-green-700/40'
          : 'bg-slate-800/60 border-slate-700/40'
      }`}>
        <p className="text-green-400 text-xs font-semibold uppercase tracking-wider mb-1">🚏 Next Arriving</p>
        {loading ? (
          <div className="h-6 bg-slate-700 rounded animate-pulse w-1/2 mt-1" />
        ) : nextArriving ? (
          <>
            <p className="text-white font-black text-2xl font-mono">{nextArriving.time}</p>
            <p className="text-green-300 text-xs mt-0.5">
              in {nextArriving.minutesAhead} min · {nextArriving.stop}
            </p>
          </>
        ) : (
          <p className="text-slate-500 text-sm mt-1">No data yet</p>
        )}
      </div>

      {/* Last Updated */}
      <StatCard
        icon="🕐"
        label="Last Updated"
        value={formatTime(lastUpdated)}
        sub={autoRefresh ? '🔁 Auto-refresh every 30s' : '⏸ Auto-refresh paused'}
        colorClass="bg-gradient-to-br from-slate-800/60 to-slate-700/40 border border-slate-700/40 text-slate-300"
      />
    </div>
  )
}
