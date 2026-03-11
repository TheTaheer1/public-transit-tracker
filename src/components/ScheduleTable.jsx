import StatusBadge from './StatusBadge'
import SkeletonRow from './SkeletonRow'
import DepartureRow from './DepartureRow'
import EmptyState from './EmptyState'

export default function ScheduleTable({ schedule, nextArrivingId, loading }) {
  return (
    <div className="bg-slate-800/60 border border-slate-700/60 rounded-2xl overflow-hidden">
      {/* Table header */}
      <div className="px-5 py-4 border-b border-slate-700/60 flex items-center justify-between">
        <h2 className="text-white font-bold text-lg">📋 Upcoming Departures</h2>
        {!loading && schedule.length > 0 && (
          <span className="text-slate-400 text-sm">{schedule.length} departures</span>
        )}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-900/60 text-slate-400 text-xs uppercase tracking-wider">
              <th className="px-4 py-3 text-left">#</th>
              <th className="px-4 py-3 text-left">Departure Time</th>
              <th className="px-4 py-3 text-left">Next Stop</th>
              <th className="px-4 py-3 text-left">Platform</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-left">ETA</th>
            </tr>
          </thead>
          <tbody>
            {loading
              ? [...Array(6)].map((_, i) => <SkeletonRow key={i} />)
              : schedule.map((entry, idx) => (
                  <DepartureRow
                    key={entry.id}
                    entry={entry}
                    idx={idx}
                    isNext={entry.id === nextArrivingId}
                  />
                ))
            }
          </tbody>
        </table>

        {!loading && schedule.length === 0 && <EmptyState />}
      </div>
    </div>
  )
}
