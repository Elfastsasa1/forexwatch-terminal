const REPO = 'Elfastsasa1/forexwatch-data'
const BASE = `https://raw.githubusercontent.com/${REPO}/main/public`

const _bust = `?t=${Math.floor(Date.now() / 60000)}`   // refresh once per min

export async function fetchSnapshot() {
  const r = await fetch(`${BASE}/snapshot.json${_bust}`)
  if (!r.ok) throw new Error(`fetch snapshot failed: ${r.status}`)
  return r.json()
}

export async function fetchRegime() {
  const r = await fetch(`${BASE}/regime.json${_bust}`)
  if (!r.ok) throw new Error(`fetch regime failed: ${r.status}`)
  return r.json()
}

export async function fetchSessionHeatmap() {
  const r = await fetch(`${BASE}/session_heatmap.json${_bust}`)
  if (!r.ok) throw new Error(`fetch session failed: ${r.status}`)
  return r.json()
}

export async function fetchCurrencyStrength() {
  const r = await fetch(`${BASE}/currency_strength.json${_bust}`)
  if (!r.ok) throw new Error(`fetch strength failed: ${r.status}`)
  return r.json()
}

// formatters
export const formatNum = (n, d = 2) => {
  if (n == null || isNaN(n)) return '—'
  if (Math.abs(n) >= 1e12) return (n / 1e12).toFixed(d) + 'T'
  if (Math.abs(n) >= 1e9) return (n / 1e9).toFixed(d) + 'B'
  if (Math.abs(n) >= 1e6) return (n / 1e6).toFixed(d) + 'M'
  if (Math.abs(n) >= 1e3) return (n / 1e3).toFixed(d) + 'k'
  return Number(n).toFixed(d)
}

export const formatPct = (n, d = 2) => {
  if (n == null || isNaN(n)) return '—'
  const sign = n > 0 ? '+' : ''
  return `${sign}${(n).toFixed(d)}%`
}

export const formatRel = (ts) => {
  if (!ts) return '—'
  const now = Math.floor(Date.now() / 1000)
  const delta = now - ts
  if (delta < 60) return `${delta}s ago`
  if (delta < 3600) return `${Math.floor(delta / 60)}m ago`
  if (delta < 86400) return `${Math.floor(delta / 3600)}h ago`
  return `${Math.floor(delta / 86400)}d ago`
}
