import StatusBadge from './StatusBadge'

export default function DepartureRow({ entry, idx, isNext }) {
  return (
    <tr
      className={`border-b border-slate-700/30 transition-colors duration-200 ${
        isNext ? 'bg-green-500/10 hover:bg-green-500/15' : 'hover:bg-slate-700/30'
      }`}
    >
      <td className="px-4 py-3 text-slate-500 text-sm">{idx + 1}</td>

      {/* Time + NEXT badge */}
      <td className="px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="text-white font-bold text-base font-mono">{entry.time}</span>
          {isNext && (
            <span className="next-arriving bg-green-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
              NEXT
            </span>
          )}
        </div>
      </td>

      {/* Stop */}
      <td className="px-4 py-3 text-slate-300 text-sm">{entry.stop}</td>

      {/* Platform */}
      <td className="px-4 py-3">
        <span className="bg-blue-500/20 text-blue-300 border border-blue-500/30 px-2.5 py-0.5 rounded-lg text-xs font-semibold">
          {entry.platform}
        </span>
      </td>

      {/* Status */}
      <td className="px-4 py-3">
        <StatusBadge status={entry.status} />
      </td>

      {/* ETA */}
      <td className="px-4 py-3 text-slate-400 text-sm">
        {entry.minutesAhead < 2
          ? <span className="text-green-400 font-semibold">Arriving now</span>
          : `${entry.minutesAhead} min`}
      </td>
    </tr>
  )
}
