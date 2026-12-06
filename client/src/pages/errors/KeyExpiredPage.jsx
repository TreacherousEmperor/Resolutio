import StatusPage from '../../components/StatusPage.jsx'
import KeyForm from '../../components/KeyForm.jsx'
import { ClockIcon } from '../../components/Icons.jsx'

function KeyExpiredPage() {
  return (
    <StatusPage icon={<ClockIcon />} eyebrow="API key expired" title="Your API key has expired">
      <p className="status-text">
        Development keys from Riot stop working after 24 hours. Get a new one at developer.riotgames.com and paste it
        below to keep going.
      </p>
      <KeyForm layout="inline" />
      <p className="status-hint">
        <a href="https://developer.riotgames.com" target="_blank" rel="noreferrer">How do I get a new key?</a>
      </p>
    </StatusPage>
  )
}

export default KeyExpiredPage
