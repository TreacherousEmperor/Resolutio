import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import StatusPage from '../../components/StatusPage.jsx'
import { ClockIcon } from '../../components/Icons.jsx'

// Překročený limit Riot API. Odpočet podle hlavičky Retry-After, pak se vrátí zpět.
function RateLimitPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const total = location.state?.retryAfter || 60
  const [left, setLeft] = useState(total)

  useEffect(() => {
    if (left <= 0) {
      navigate(-1)
      return
    }
    const t = setTimeout(() => setLeft((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [left, navigate])

  const mm = Math.floor(left / 60)
  const ss = String(left % 60).padStart(2, '0')

  return (
    <StatusPage icon={<ClockIcon />} eyebrow="Rate limit reached" title="Slow down a little" tone="blue">
      <p className="status-text">
        Personal Riot keys allow 20 requests per second and 100 every 2 minutes. You’ve hit that limit, so we’ll try
        again automatically.
      </p>
      <div className="retry-box">
        <p>Retrying in {mm}:{ss}</p>
        <div className="progress"><span style={{ width: `${((total - left) / total) * 100}%` }} /></div>
      </div>
      <div className="status-actions">
        <button className="btn" onClick={() => navigate(-1)}>Retry now</button>
        <Link className="btn" to="/home">Go home</Link>
      </div>
    </StatusPage>
  )
}

export default RateLimitPage
