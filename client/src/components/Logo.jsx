import { Link } from 'react-router-dom'

function Logo({ to = '/home', size = 'md' }) {
  return (
    <Link to={to} className={`logo logo-${size}`} aria-label="Resolutio">
      <span className="logo-mark">R</span>
      <span className="logo-text">Resolutio</span>
    </Link>
  )
}

export default Logo
