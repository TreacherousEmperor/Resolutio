import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import RegionSelect from './RegionSelect.jsx'
import { KEY_PATTERN, useApiKey } from '../context/ApiKeyContext.jsx'
import { apiGet } from '../api/client.js'

// Formulář pro vložení Riot API klíče. Klíč nejdřív ověříme přes backend
// (GET /api/key/check), teprve potom ho uložíme do prohlížeče.
// layout="stacked" = karta na bráně, layout="inline" = řádek na chybových stránkách.
function KeyForm({ layout = 'stacked', redirectTo = '/home' }) {
  const { region: savedRegion, connect } = useApiKey()
  const [region, setRegion] = useState(savedRegion)
  const [key, setKey] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    const trimmed = key.trim()
    if (!KEY_PATTERN.test(trimmed)) {
      setError('That doesn’t look like a Riot key. It should start with RGAPI- followed by 36 characters.')
      return
    }

    setLoading(true)
    setError('')
    try {
      await apiGet('/key/check', { apiKey: trimmed, region })
      connect(trimmed, region)
      navigate(redirectTo)
    } catch (err) {
      if (err.code === 'API_KEY_INVALID') {
        setError('Riot didn’t accept this key (403). It may be expired or mistyped, so generate a new one.')
      } else if (err.code === 'API_KEY_MISSING') {
        setError('The key didn’t reach Riot (401). Restart the server and try again.')
      } else if (err.code === 'RATE_LIMITED') {
        setError('Too many requests right now. Wait a few seconds and try again.')
      } else {
        setError(err.message)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className={`key-form key-form-${layout}`} onSubmit={handleSubmit}>
      <div className="key-form-box">
        <RegionSelect value={region} onChange={setRegion} id={`key-region-${layout}`} />
        <label className="key-form-input">
          <span className="field-mini-label">Riot API key</span>
          <input
            className="mono"
            value={key}
            onChange={(e) => setKey(e.target.value)}
            placeholder="RGAPI-xxxxxxxx-xxxx-xxxx-xxxx"
            aria-label="Riot API key"
            autoComplete="off"
            spellCheck="false"
          />
        </label>
        {layout === 'inline' && (
          <button className="btn btn-primary" type="submit" disabled={loading}>
            {loading ? 'Checking…' : 'Connect'}
          </button>
        )}
      </div>

      {error && <p className="form-error" role="alert">{error}</p>}

      {layout === 'stacked' && (
        <>
          <p className="key-form-hint">
            Stored only in this browser. Development keys expire every 24 hours. Get one at{' '}
            <a href="https://developer.riotgames.com" target="_blank" rel="noreferrer">developer.riotgames.com</a>
          </p>
          <button className="btn btn-primary btn-lg btn-block" type="submit" disabled={loading}>
            {loading ? 'Checking key…' : 'Connect'}
          </button>
        </>
      )}
    </form>
  )
}

export default KeyForm
