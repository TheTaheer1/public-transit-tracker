export default function RouteChips({ routes, selectedRoute, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2">
      {routes.map(route => (
        <button
          key={route.id}
          onClick={() => onSelect(route)}
          className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200 ${
            selectedRoute.id === route.id
              ? 'bg-blue-500 border-blue-400 text-white shadow-lg shadow-blue-500/25'
              : 'bg-slate-700/50 border-slate-600 text-slate-300 hover:bg-slate-700 hover:border-slate-500'
          }`}
        >
          {route.name}
        </button>
      ))}
    </div>
  )
}
