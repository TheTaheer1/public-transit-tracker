const STATUS_STYLES = {
  'On Time':  'bg-green-500/20 text-green-300 border-green-500/40',
  'Delayed':  'bg-red-500/20 text-red-300 border-red-500/40',
  'Scheduled':'bg-yellow-500/20 text-yellow-300 border-yellow-500/40',
}

const STATUS_ICONS = {
  'On Time': '✅',
  'Delayed': '⚠️',
  'Scheduled': '🕒',
}

export default function StatusBadge({ status }) {
  const style = STATUS_STYLES[status] || STATUS_STYLES['Scheduled']
  const icon = STATUS_ICONS[status] || STATUS_ICONS['Scheduled']
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${style}`}>
      {icon} {status}
    </span>
  )
}
