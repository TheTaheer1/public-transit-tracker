export default function SkeletonRow() {
  return (
    <tr className="border-b border-slate-700/40">
      {[...Array(6)].map((_, i) => (
        <td key={i} className="px-4 py-3">
          <div className="h-4 bg-slate-700 rounded animate-pulse w-3/4" />
        </td>
      ))}
    </tr>
  )
}
