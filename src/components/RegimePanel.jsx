import { LineChart, Line, ResponsiveContainer, YAxis, ReferenceLine, Tooltip } from 'recharts'
import { formatRel } from '../lib/api'

const REGIME_META = {
  mono:        { color: '#fbbf24', label: 'mono',       desc: 'single mechanism' },
  multi:       { color: '#7dd3fc', label: 'multi',      desc: 'multiple agents' },
  rich_multi:  { color: '#4ade80', label: 'rich multi', desc: 'pre-trend tension' },
  breaking:    { color: '#f87171', label: 'breaking',   desc: 'mean-revert / chop' },
  unknown:     { color: '#7c8597', label: 'unknown',    desc: '—' },
}

// q values used by backend: -5 ... +5
const Q_AXIS = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5]

function HqMini({ hq }) {
  if (!hq || hq.length !== 11) return null
  const data = Q_AXIS.map((q, i) => ({ q, h: hq[i] }))
  const minH = Math.min(...hq)
  const maxH = Math.max(...hq)
  const pad = (maxH - minH) * 0.1 || 0.05
  return (
    <div className="h-12 -mx-1">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
          <YAxis hide domain={[minH - pad, maxH + pad]} />
          <ReferenceLine y={0.5} stroke="#374151" strokeDasharray="2 2" />
          <Line type="monotone" dataKey="h" stroke="#7dd3fc"
            strokeWidth={1.5} dot={false} isAnimationActive={false} />
          <Tooltip
            contentStyle={{ background: '#10131a', border: '1px solid #1f2430',
              fontSize: 11, padding: 6 }}
            labelFormatter={(v) => `q = ${v}`}
            formatter={(v) => [`h(q) = ${Number(v).toFixed(3)}`, '']}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

function PairCard({ pair, tf, state }) {
  const meta = REGIME_META[state.classification] || REGIME_META.unknown
  return (
    <div className="bg-panel border border-border rounded-lg p-3 hover:border-border/80 transition">
      <div className="flex items-baseline justify-between mb-1">
        <div className="font-mono text-sm font-semibold">{pair}</div>
        <div className="text-[10px] text-muted font-mono uppercase">{tf}</div>
      </div>
      <div className="flex items-center gap-2 mb-2">
        <span
          className="text-[10px] font-mono px-2 py-0.5 rounded uppercase tracking-wide"
          style={{ background: meta.color + '22', color: meta.color, border: `1px solid ${meta.color}55` }}
        >
          {meta.label}
        </span>
        <span className="text-[10px] text-muted">{meta.desc}</span>
      </div>
      <HqMini hq={state.h_q} />
      <div className="grid grid-cols-2 gap-2 text-[11px] font-mono mt-1.5">
        <div>
          <span className="text-muted">h(2): </span>
          <span className={state.h_2_hurst > 0.55 ? 'text-good' :
              state.h_2_hurst < 0.45 ? 'text-bad' : 'text-fg'}>
            {state.h_2_hurst?.toFixed(3) ?? '—'}
          </span>
        </div>
        <div>
          <span className="text-muted">decay: </span>
          <span className="text-fg">{state.decay?.toFixed(3) ?? '—'}</span>
        </div>
      </div>
      <div className="text-[10px] text-muted mt-1">
        {state.bars_used} bars · {formatRel(state.computed_at)}
      </div>
    </div>
  )
}

export default function RegimePanel({ regime }) {
  if (!regime?.pairs) {
    return (
      <div className="bg-panel border border-border rounded-lg p-6 text-center text-muted text-sm">
        No regime data yet. Backend MFDFA worker hasn't run successfully.
      </div>
    )
  }

  // flatten to pair × timeframe
  const cards = []
  for (const [pair, tfs] of Object.entries(regime.pairs)) {
    for (const [tf, state] of Object.entries(tfs)) {
      cards.push({ pair, tf, state })
    }
  }
  if (cards.length === 0) {
    return (
      <div className="bg-panel border border-border rounded-lg p-6 text-center text-muted text-sm">
        Regime cache is empty. Run the MFDFA worker on the VPS.
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
      {cards.map(({ pair, tf, state }) => (
        <PairCard key={`${pair}-${tf}`} pair={pair} tf={tf} state={state} />
      ))}
    </div>
  )
}
