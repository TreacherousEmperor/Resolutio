import { useNavigate } from 'react-router-dom'
import Avatar from '../components/Avatar.jsx'
import { maskKey, useApiKey } from '../context/ApiKeyContext.jsx'
import { COLORS } from '../data/mock.js'
import '../styles/settings.css'

const SECTIONS = [
  { id: 'account', label: 'Account' },
  { id: 'claimed-profiles', label: 'Claimed profiles' },
  { id: 'api-key', label: 'Riot API key' },
]

// Nastavení účtu. Část "Riot API key" už funguje (klíč z prohlížeče),
// účet a nárokované profily jsou zatím jen rozhraní (čekají na databázi).
function SettingsPage() {
  const { apiKey, hoursLeft, minutesLeft, disconnect } = useApiKey()
  const navigate = useNavigate()

  function replaceKey() {
    disconnect()
    navigate('/')
  }

  return (
    <div className="container">
      <header className="page-header">
        <h1>Account settings</h1>
        <p>Manage your account, claimed League profiles and Riot API key.</p>
      </header>

      <div className="settings-layout">
        <nav className="card settings-nav" aria-label="Settings">
          {SECTIONS.map((s) => <a key={s.id} href={`#${s.id}`}>{s.label}</a>)}
          <button className="settings-logout">Log out</button>
        </nav>

        <div className="settings-body">
          <section id="account" className="card settings-card">
            <h2>Account</h2>
            <div className="settings-row">
              <div>
                <p className="text-dim small">Email</p>
                <p>Not logged in</p>
              </div>
              <button className="btn" disabled>Change email</button>
            </div>
            <div className="settings-row">
              <div>
                <p className="text-dim small">Password</p>
                <p>Accounts come with the database part of the project.</p>
              </div>
              <button className="btn" disabled>Change password</button>
            </div>
          </section>

          <section id="claimed-profiles" className="card settings-card">
            <h2>Claimed profiles</h2>
            <p className="text-muted">League accounts you have verified as yours. Claimed profiles show a verified badge.</p>
            <div className="claimed">
              <Avatar name="Kaori" color={COLORS.red} size={34} />
              <div>
                <p><strong>Kaori</strong> <span className="text-dim">#EUW1</span> <span className="badge badge-gold">Primary</span></p>
                <p className="text-green small">EUW · Example profile</p>
              </div>
              <button className="btn" disabled>Remove</button>
            </div>
            <button className="btn btn-primary" disabled>+ Claim another profile</button>
          </section>

          <section id="api-key" className="card settings-card">
            <h2>Riot API key</h2>
            <p className="text-muted">Your key is stored only in this browser and is never saved on our server.</p>
            <div className="settings-row">
              <div>
                <p className="text-dim small">Current key</p>
                <p className="mono">{maskKey(apiKey)}</p>
              </div>
              <div className="settings-actions">
                <button className="btn btn-primary" onClick={replaceKey}>Replace key</button>
                <button className="btn btn-danger" onClick={replaceKey}>Remove key</button>
              </div>
            </div>
            <span className="key-pill">
              <span className="dot" /> Active · development key · expires in {hoursLeft}h {minutesLeft}m
            </span>
          </section>

          <section className="card settings-card">
            <h2>Session</h2>
            <div className="settings-row">
              <div>
                <p className="text-dim small">Logged in on this device</p>
                <p>{navigator.userAgent.includes('Windows') ? 'Windows' : 'This device'} · browser session</p>
              </div>
              <div className="settings-actions">
                <button className="btn" disabled>Log out</button>
                <button className="btn btn-danger" disabled>Delete account</button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default SettingsPage
