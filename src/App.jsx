import { useEffect, useState, useCallback } from 'react'
import { fetchSnapshot, formatRel } from './lib/api'
import RegimePanel from './components/RegimePanel'
import CurrencyStrengthPanel from './components/CurrencyStrengthPanel'
import SessionHeatmapPanel from './components/SessionHeatmapPanel'

export default function App() {
  const [snap, setSnap] = useState(null)
  const [err, setErr] = useState(null)
  const [loading, setLoading] = useState(true)
  const [tick, setTick] = useState(0)

  const load = useCallback(async () => {
    try {
      setLoading(true)
      const data = await fetchSnapshot()
      setSnap(data)
      setErr(null)
    } catch (e) {
      setErr(e.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
    const id = setInterval(load, 60000)
    return () => clearInterval(id)
  }, [load])

  // tick clock for "Xs ago" label
  useEffect(() => {
    const id = setInterval(() => setTick(t => t + 1), 5000)
    return () => clearInterval(id)
  }, [])

  const computedAt = snap?.regime?.computed_at
  const isStale = computedAt && Math.floor(Date.now() / 1000) - computedAt > 1800

  return (
    <div className="min-h-screen bg-bg text-fg font-sans">
      {/* Header */}
      <header className="border-b border-border bg-panel sticky top-0 z-10 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="font-mono text-accent text-lg font-bold tracking-tight">
              FXWATCH
            </div>
            <div className="text-xs text-muted hidden sm:block">
              fractal forex intelligence
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs">
              <span className={`h-2 w-2 rounded-full ${
                err ? 'bg-bad' : isStale ? 'bg-accent' : 'bg-good animate-pulse'
              }`} />
              <span className="text-muted">
                {err ? 'OFFLINE' : isStale ? 'STALE' : 'LIVE'}
              </span>
            </div>
            {computedAt && (
              <div className="text-xs text-muted font-mono">
                {formatRel(computedAt)}
              </div>
            )}
            <button
              onClick={load}
              disabled={loading}
              className="text-xs px-2 py-1 border border-border rounded hover:bg-panelHi disabled:opacity-50 transition"
            >
              {loading ? '…' : '↻'}
            </button>
          </div>
        </div>
      </header>

      {/* Body */}
      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {err && (
          <div className="border border-bad/40 bg-bad/10 text-bad/90 px-4 py-3 rounded text-sm">
            <strong>fetch error:</strong> {err}
            <div className="text-xs text-muted mt-1">
              Backend mungkin belum push data pertama. Coba refresh dalam beberapa menit.
            </div>
          </div>
        )}

        {!snap && !err && (
          <div className="text-muted text-sm py-10 text-center">
            Loading first snapshot…
          </div>
        )}

        {snap && (
          <>
            {/* Top: regime grid */}
            <section>
              <h2 className="text-xs uppercase tracking-widest text-muted font-mono mb-3">
                Regime — MFDFA classification per pair
              </h2>
              <RegimePanel regime={snap.regime} />
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Currency strength */}
              <section>
                <h2 className="text-xs uppercase tracking-widest text-muted font-mono mb-3">
                  Currency Strength — 4d aggregate
                </h2>
                <CurrencyStrengthPanel data={snap.currency_strength} />
              </section>

              {/* Session heatmap summary */}
              <section>
                <h2 className="text-xs uppercase tracking-widest text-muted font-mono mb-3">
                  Best Trading Windows — UTC
                </h2>
                <SessionHeatmapPanel summary={snap.session_heatmap_summary} />
              </section>
            </div>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-10 py-4 text-center text-xs text-muted">
        FXWatch v{snap?.meta?.version ?? '0.1'} · MFDFA + HMM + currency strength · public CDN
        <span className="hidden sm:inline"> · auto refresh 60s</span>
      </footer>
    </div>
  )
}
