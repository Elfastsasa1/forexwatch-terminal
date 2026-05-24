const SESSION_COLORS = {
  Sydney:  '#a78bfa',
  Tokyo:   '#f87171',
  London:  '#7dd3fc',
  NewYork: '#fbbf24',
}

function PairRow({ pair, top3 }) {
  return (
    <div className="flex items-center gap-3 py-2 border-b border-border last:border-b-0">
      <div className="font-mono text-sm w-20">{pair}</div>
      <div className="flex flex-1 gap-2 text-[11px] font-mono">
        {top3.map((b, i) => (
          <div
            key={i}
            className="flex-1 bg-panelHi rounded px-2 py-1 text-center"
            style={{
              borderTop: `2px solid ${SESSION_COLORS[b.sessions?.[0]] || '#374151'}`,
            }}
          >
            <div className="text-fg">{String(b.hour_utc).padStart(2, '0')}:00</div>
            <div className="text-muted text-[10px]">{(b.avg_range_pct).toFixed(3)}%</div>
            <div className="text-[9px] truncate" style={{ color: SESSION_COLORS[b.sessions?.[0]] }}>
              {b.sessions?.join('+') || '—'}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function SessionHeatmapPanel({ summary }) {
  if (!summary || Object.keys(summary).length === 0) {
    return (
      <div className="bg-panel border border-border rounded-lg p-6 text-center text-muted text-sm">
        No session data yet. Need ~50+ 4h bars per pair to compute.
      </div>
    )
  }

  const rows = Object.entries(summary).slice(0, 11)

  return (
    <div className="bg-panel border border-border rounded-lg p-4">
      <div className="text-[10px] text-muted mb-2 font-mono uppercase tracking-wide">
        Top 3 hours by avg range % (UTC)
      </div>
      {rows.map(([pair, top3]) => (
        <PairRow key={pair} pair={pair} top3={top3} />
      ))}
      <div className="flex gap-3 mt-3 text-[10px] font-mono">
        {Object.entries(SESSION_COLORS).map(([name, color]) => (
          <div key={name} className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full" style={{ background: color }} />
            <span className="text-muted">{name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
