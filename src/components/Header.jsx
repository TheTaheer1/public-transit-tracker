import RefreshControls from './RefreshControls'

export default function Header({ autoRefresh, onToggleAutoRefresh, onRefresh, loading }) {
  return (
    <header className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 border-b border-blue-700/50 shadow-2xl">
      <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight">
            🚌 <span className="bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent">
              Public Transit Tracker
            </span>
          </h1>
          <p className="text-blue-300 text-sm mt-0.5">Real-time bus & train schedules at a glance</p>
        </div>

        <RefreshControls
          autoRefresh={autoRefresh}
          onToggleAutoRefresh={onToggleAutoRefresh}
          onRefresh={onRefresh}
          loading={loading}
        />
      </div>
    </header>
  )
}
