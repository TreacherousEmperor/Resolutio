import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useApiKey } from '../context/ApiKeyContext.jsx'

// Hlídá stránky, které potřebují Riot API klíč.
function RequireKey() {
  const { apiKey, expired } = useApiKey()
  const location = useLocation()

  if (!apiKey) return <Navigate to="/" replace state={{ from: location.pathname }} />
  if (expired) return <Navigate to="/error/key-expired" replace />
  return <Outlet />
}

export default RequireKey
