import { Link, Navigate } from 'react-router-dom'
import Logo from '../components/Logo.jsx'
import KeyForm from '../components/KeyForm.jsx'
import Avatar from '../components/Avatar.jsx'
import { LockIcon, ArrowRightIcon } from '../components/Icons.jsx'
import { useApiKey } from '../context/ApiKeyContext.jsx'
import { LEADERBOARD, PATCH_NOTES } from '../data/mock.js'
import '../styles/gate.css'

// Vstupní brána: bez Riot API klíče se do aplikace nedostaneš.
// Návrh "Hero v3 / Layout C – Minimal".
function GatePage() {
  const { apiKey, expired } = useApiKey()
  if (apiKey && !expired) return <Navigate to="/home" replace />

  return (
    <div className="gate">
      <section className="gate-hero">
        <Logo to="/" size="lg" />

        <div className="gate-hero-text">
          <p className="eyebrow">League of Legends stats</p>
          <h1>
            Every summoner,
            <br />
            <span className="text-gold">one key away.</span>
          </h1>
          <p className="gate-lead">
            Rank, champions and match history for any player. Resolutio runs on your personal Riot API key, so connect
            it to get in.
          </p>
        </div>

        <div className="gate-cards">
          <a className="gate-mini gate-mini-patch" href={PATCH_NOTES.url} target="_blank" rel="noreferrer">
            <div className="gate-mini-thumb" />
            <div>
              <p className="gate-mini-label">
                <span className="text-gold">Patch {PATCH_NOTES.version}</span> <span className="badge badge-blue">New</span>
              </p>
              <p className="gate-mini-title">{PATCH_NOTES.title}</p>
              <p className="gate-mini-link">Read on leagueoflegends.com <ArrowRightIcon width={12} height={12} /></p>
            </div>
          </a>
          <div className="gate-mini gate-mini-players">
            <p className="gate-mini-label text-dim">Top players · EUW</p>
            <div className="gate-mini-row">
              {LEADERBOARD.slice(0, 3).map((p) => (
                <div key={p.name} className="gate-mini-player">
                  <Avatar name={p.name} color={p.color} size={22} />
                  <div>
                    <p>{p.name}</p>
                    <p className="text-gold">{p.lp.toLocaleString('en')} LP</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="gate-copy">
          © 2026 Resolutio · Unofficial fan tool. Not endorsed by Riot Games. ·{' '}
          <Link to="/about">About</Link> · <Link to="/terms">Terms</Link> · <Link to="/privacy">Privacy</Link>
        </p>
      </section>

      <section className="gate-panel">
        <div className="gate-card card">
          <span className="badge badge-gold"><LockIcon width={11} height={11} /> API key required</span>
          <h2>Connect your API key</h2>
          <p className="text-muted">Pick your region and paste your personal Riot key to continue.</p>
          <KeyForm />
          <p className="gate-help">
            <a className="link-muted" href="https://developer.riotgames.com" target="_blank" rel="noreferrer">
              How do I get a key?
            </a>
          </p>
        </div>
      </section>
    </div>
  )
}

export default GatePage
