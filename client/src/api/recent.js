// Posledně hledaní hráči (max. 3), uložení v localStorage.
const RECENT_KEY = 'resolutio.recent'

export function loadRecent() {
  try {
    return JSON.parse(localStorage.getItem(RECENT_KEY)) || []
  } catch {
    return []
  }
}

export function saveRecent(entry) {
  const id = (r) => `${r.gameName}#${r.tagLine}`.toLowerCase()
  const list = loadRecent().filter((r) => id(r) !== id(entry))
  localStorage.setItem(RECENT_KEY, JSON.stringify([entry, ...list].slice(0, 3)))
}
