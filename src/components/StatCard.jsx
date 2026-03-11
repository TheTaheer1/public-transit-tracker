export default function StatCard({ label, value, sub, colorClass, icon }) {
  return (
    <div className={`border rounded-2xl px-5 py-4 transition-all duration-300 ${colorClass}`}>
      <p className="text-xs font-semibold uppercase tracking-wider mb-1 opacity-70">{icon} {label}</p>
      <p className="text-white font-black text-2xl font-mono leading-tight">{value}</p>
      {sub && <p className="text-xs mt-0.5 opacity-60">{sub}</p>}
    </div>
  )
}
