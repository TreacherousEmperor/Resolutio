import { Link } from 'react-router-dom'
import { useApiKey } from '../context/ApiKeyContext.jsx'

// Odznak "API key active · 21h left" v navigaci.
function KeyStatus({ compact = false }) {
  const { apiKey, expired, hoursLeft } = useApiKey()

  if (!apiKey) {
    return (
      <Link to="/" className="key-status key-status-off">
        <span className="dot" /> {compact ? 'No key' : 'No API key'}
      </Link>
    )
  }
  if (expired) {
    return (
      <Link to="/error/key-expired" className="key-status key-status-expired">
        <span className="dot" /> {compact ? 'Expired' : 'API key expired'}
      </Link>
    )
  }
  return (
    <Link to="/settings#api-key" className="key-status">
      <span className="dot" /> {compact ? `${hoursLeft}h` : `API key active · ${hoursLeft}h left`}
    </Link>
  )
}

export default KeyStatus
