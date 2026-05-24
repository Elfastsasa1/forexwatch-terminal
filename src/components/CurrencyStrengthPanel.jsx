import { formatRel } from '../lib/api'

export default function CurrencyStrengthPanel({ data }) {
  if (!data?.score) {
    return (
      <div className="bg-panel border border-border rounded-lg p-6 text-center text-muted text-sm">
        No currency strength data yet.
      </div>
    )
  }

  const ranked = data.ranked || []
  const max = 10        // normalized scale -10..+10

  return (
    <div className="bg-panel border border-border rounded-lg p-4">
      <div className="space-y-2">
        {ranked.map(([ccy, score]) => {
          const pct = Math.abs(score) / max * 100
          const isPos = score >= 0
          return (
            <div key={ccy} className="flex items-center gap-3">
              <div className="w-12 font-mono text-xs">{ccy}</div>
              <div className="flex-1 relative h-5 bg-panelHi rounded overflow-hidden">
                <div className="absolute inset-y-0 left-1/2 w-px bg-border" />
                <div
                  className="absolute inset-y-0 transition-all"
                  style={{
                    [isPos ? 'left' : 'right']: '50%',
                    width: `${pct / 2}%`,
                    background: isPos ? '#4ade80' : '#f87171',
                    opacity: 0.7,
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center text-[10px] font-mono text-fg">
                  {isPos ? '+' : ''}{score.toFixed(2)}
                </div>
              </div>
            </div>
          )
        })}
      </div>
      <div className="text-[10px] text-muted mt-3 font-mono">
        timeframe: {data.timeframe} · lookback: {data.lookback_bars} bars · {formatRel(data.computed_at)}
      </div>
    </div>
  )
}
