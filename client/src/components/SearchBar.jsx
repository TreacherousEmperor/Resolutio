import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import RegionSelect from './RegionSelect.jsx'
import { SearchIcon } from './Icons.jsx'
import { parseRiotId, profilePath } from '../api/client.js'
import { useApiKey } from '../context/ApiKeyContext.jsx'
import { saveRecent } from '../api/recent.js'

// Vyhledávání hráče podle Riot ID (Jméno #TAG) a regionu.
function SearchBar({ initialValue = '', size = 'lg' }) {
  const { region: savedRegion, setRegion } = useApiKey()
  const [region, setLocalRegion] = useState(savedRegion)
  const [value, setValue] = useState(initialValue)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    const id = parseRiotId(value)
    if (!id) {
      setError('Write the Riot ID as Game name #TAG, for example Kaori #EUW1.')
      return
    }
    setError('')
    saveRecent({ ...id, region })
    navigate(profilePath(region, id.gameName, id.tagLine))
  }

  function changeRegion(r) {
    setLocalRegion(r)
    setRegion(r)
  }

  return (
    <form className={`search-bar search-bar-${size}`} onSubmit={handleSubmit} role="search">
      <div className="search-bar-box">
        <RegionSelect value={region} onChange={changeRegion} id={`search-region-${size}`} />
        <label className="search-bar-input">
          <span className="field-mini-label">Riot ID</span>
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Game name  #TAG"
            aria-label="Riot ID"
            autoComplete="off"
          />
        </label>
        <button className="btn btn-primary search-bar-btn" type="submit">
          <SearchIcon /> Search
        </button>
      </div>
      {error && <p className="form-error">{error}</p>}
    </form>
  )
}

export default SearchBar
