import RouteChips from './RouteChips'

export default function RouteSelector({ routes, selectedRoute, onSelect }) {
  return (
    <div className="bg-slate-800/60 border border-slate-700/60 rounded-2xl p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-white font-bold text-lg">🗺️ Select Route</h2>
        <span className="bg-blue-500/20 text-blue-300 border border-blue-500/30 px-3 py-1 rounded-full text-xs font-semibold">
          {routes.length} routes available
        </span>
      </div>

      {/* Dropdown */}
      <div className="relative">
        <select
          value={selectedRoute.id}
          onChange={(e) => {
            const route = routes.find(r => r.id === Number(e.target.value))
            if (route) onSelect(route)
          }}
          className="w-full bg-slate-900 border border-slate-600 hover:border-blue-500 focus:border-blue-500 focus:outline-none text-white rounded-xl px-4 py-3 text-sm font-medium appearance-none cursor-pointer transition-colors duration-200"
        >
          {routes.map(route => (
            <option key={route.id} value={route.id}>
              {route.label}
            </option>
          ))}
        </select>
        {/* Dropdown arrow */}
        <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center">
          <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {/* Route cards — quick-select chips */}
      <RouteChips routes={routes} selectedRoute={selectedRoute} onSelect={onSelect} />
    </div>
  )
}
