export default function RefreshControls({ autoRefresh, onToggleAutoRefresh, onRefresh, loading }) {
  return (
    <div className="flex items-center gap-3">
      {/* Auto-refresh toggle */}
      <button
        onClick={onToggleAutoRefresh}
        className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border transition-all duration-200 ${
          autoRefresh
            ? 'bg-green-500/20 border-green-500/50 text-green-300 hover:bg-green-500/30'
            : 'bg-slate-700/50 border-slate-600 text-slate-400 hover:bg-slate-700'
        }`}
      >
        <span className={`w-2 h-2 rounded-full ${autoRefresh ? 'bg-green-400 animate-pulse' : 'bg-slate-500'}`} />
        {autoRefresh ? 'Auto-refresh ON' : 'Auto-refresh OFF'}
      </button>

      {/* Manual refresh */}
      <button
        onClick={onRefresh}
        disabled={loading}
        className="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-400 disabled:bg-blue-800 disabled:cursor-not-allowed text-white font-semibold rounded-full text-sm transition-all duration-200 shadow-lg"
      >
        <span className={loading ? 'animate-spin inline-block' : ''}>🔄</span>
        {loading ? 'Refreshing…' : 'Refresh'}
      </button>
    </div>
  )
}
