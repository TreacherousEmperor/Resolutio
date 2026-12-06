import StatusPage from '../../components/StatusPage.jsx'
import KeyForm from '../../components/KeyForm.jsx'
import { KeyIcon } from '../../components/Icons.jsx'

function InvalidKeyPage() {
  return (
    <StatusPage icon={<KeyIcon />} eyebrow="Invalid API key" title="Riot didn’t accept this key" tone="red">
      <p className="status-text">
        The key may be mistyped, revoked or from a different product. Copy it again from developer.riotgames.com, including
        the RGAPI- part.
      </p>
      <KeyForm layout="inline" />
      <p className="status-hint">
        <a href="https://developer.riotgames.com" target="_blank" rel="noreferrer">How do I get a key?</a>
      </p>
    </StatusPage>
  )
}

export default InvalidKeyPage
