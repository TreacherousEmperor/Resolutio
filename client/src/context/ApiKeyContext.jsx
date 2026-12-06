/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

// Riot API klíč uživatele. Ukládá se jen do localStorage v prohlížeči.
// Vývojové klíče od Riotu platí 24 hodin od vygenerování; čas počítáme
// od chvíle, kdy ho uživatel vložil (přesnější údaj Riot API nevrací).
const STORAGE_KEY = 'resolutio.apiKey'
const KEY_LIFETIME_MS = 24 * 60 * 60 * 1000

export const KEY_PATTERN = /^RGAPI-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

const ApiKeyContext = createContext(null)

function loadStored() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || null
  } catch {
    return null
  }
}

export function ApiKeyProvider({ children }) {
  const [stored, setStored] = useState(loadStored)
  // Aktuální čas, obnovuje se každou minutu kvůli odpočtu platnosti klíče.
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 60 * 1000)
    return () => clearInterval(t)
  }, [])

  const connect = useCallback((key, region) => {
    const savedAt = Date.now()
    const value = { key: key.trim(), region, savedAt }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
    setStored(value)
    setNow(savedAt)
  }, [])

  const disconnect = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY)
    setStored(null)
  }, [])

  const setRegion = useCallback((region) => {
    setStored((prev) => {
      if (!prev) return prev
      const value = { ...prev, region }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
      return value
    })
  }, [])

  const value = useMemo(() => {
    const msLeft = stored ? stored.savedAt + KEY_LIFETIME_MS - now : 0
    return {
      apiKey: stored?.key || null,
      region: stored?.region || 'EUW',
      savedAt: stored?.savedAt || null,
      hoursLeft: Math.max(0, Math.floor(msLeft / 3600000)),
      minutesLeft: Math.max(0, Math.floor((msLeft % 3600000) / 60000)),
      expired: Boolean(stored) && msLeft <= 0,
      connect,
      disconnect,
      setRegion,
    }
  }, [stored, now, connect, disconnect, setRegion])

  return <ApiKeyContext.Provider value={value}>{children}</ApiKeyContext.Provider>
}

export function useApiKey() {
  const ctx = useContext(ApiKeyContext)
  if (!ctx) throw new Error('useApiKey musí být uvnitř <ApiKeyProvider>')
  return ctx
}

export function maskKey(key) {
  if (!key) return ''
  return `RGAPI-••••••••-••••-••••-••••-••••••••${key.slice(-4)}`
}
