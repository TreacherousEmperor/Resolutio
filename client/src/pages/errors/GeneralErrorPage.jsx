import { Link, useLocation, useNavigate } from 'react-router-dom'
import StatusPage from '../../components/StatusPage.jsx'
import { AlertIcon } from '../../components/Icons.jsx'

function GeneralErrorPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const detail = location.state?.message

  return (
    <StatusPage icon={<AlertIcon />} eyebrow="Something went wrong" title="We couldn’t load this page" tone="red">
      <p className="status-text">
        Riot’s servers or ours didn’t respond as expected. It’s usually temporary, so try again in a moment.
      </p>
      <div className="status-actions">
        <button className="btn btn-primary" onClick={() => navigate(-1)}>Try again</button>
        <Link className="btn" to="/home">Go home</Link>
      </div>
      {detail && <p className="error-detail mono">{detail}</p>}
    </StatusPage>
  )
}

export default GeneralErrorPage
