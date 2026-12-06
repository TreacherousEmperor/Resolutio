// Komunikace frontend -> backend. Vite proxy přesměruje /api na http://localhost:3001.
// Klíč uživatele posíláme v hlavičce X-Riot-Token; server ho předá Riotu a nikam neukládá.

export class ApiError extends Error {
  constructor(status, code, message, retryAfter) {
    super(message)
    this.status = status
    this.code = code
    this.retryAfter = retryAfter
  }
}

export async function apiGet(path, { apiKey, region, params } = {}) {
  const query = new URLSearchParams({ ...(region ? { region } : {}), ...params })
  const url = `/api${path}${query.toString() ? `?${query}` : ''}`

  let res
  try {
    res = await fetch(url, { headers: apiKey ? { 'X-Riot-Token': apiKey } : {} })
  } catch {
    throw new ApiError(0, 'BACKEND_UNREACHABLE', 'Backend neběží (spusť server: npm run dev ve složce server).')
  }

  const data = await res.json().catch(() => null)
  if (!res.ok) {
    const err = data?.error || {}
    // Vite proxy vrací 500/502 bez JSON, když backend neběží.
    if (!data && res.status >= 500) {
      throw new ApiError(0, 'BACKEND_UNREACHABLE', 'Backend neběží (spusť server: npm run dev ve složce server).')
    }
    throw new ApiError(res.status, err.code || 'UNKNOWN', err.message || `Chyba ${res.status}`, err.retryAfter)
  }
  return data
}

// Kam přesměrovat podle typu chyby z API.
export function errorRoute(err, keyExpired) {
  switch (err.code) {
    case 'API_KEY_INVALID':
    case 'API_KEY_MISSING':
      return keyExpired ? '/error/key-expired' : '/error/invalid-key'
    case 'RATE_LIMITED':
      return '/error/rate-limit'
    default:
      return '/error'
  }
}

// "Kaori#EUW1" nebo "Kaori-EUW1" -> { gameName, tagLine }
export function parseRiotId(text) {
  const value = text.trim()
  const i = Math.max(value.lastIndexOf('#'), value.lastIndexOf('-'))
  if (i <= 0 || i === value.length - 1) return null
  return { gameName: value.slice(0, i).trim(), tagLine: value.slice(i + 1).trim() }
}

export function profilePath(region, gameName, tagLine) {
  return `/summoner/${region}/${encodeURIComponent(`${gameName}-${tagLine}`)}`
}
