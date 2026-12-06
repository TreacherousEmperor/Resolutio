import { Link } from 'react-router-dom'
import StatusPage from '../../components/StatusPage.jsx'

function NotFoundPage() {
  return (
    <StatusPage big="404" eyebrow="Page not found" title="This page doesn’t exist">
      <p className="status-text">The link might be broken, or the page was moved. Let’s get you back to searching summoners.</p>
      <div className="status-actions">
        <Link className="btn btn-primary" to="/home">Go home</Link>
        <Link className="btn" to="/leaderboard">Leaderboard</Link>
      </div>
    </StatusPage>
  )
}

export default NotFoundPage
