import { Link, useNavigate } from 'react-router-dom'
import SearchBar from '../components/SearchBar.jsx'
import { loadRecent } from '../api/recent.js'
import Avatar from '../components/Avatar.jsx'
import { ArrowRightIcon } from '../components/Icons.jsx'
import { profilePath } from '../api/client.js'
import { useApiKey } from '../context/ApiKeyContext.jsx'
import { LEADERBOARD, PATCH_NOTES, ROTATION } from '../data/mock.js'
import '../styles/home.css'

const DEFAULT_RECENT = [
  { gameName: 'Kaori', tagLine: 'EUW1', region: 'EUW' },
  { gameName: 'Spear Shot', tagLine: '0001', region: 'EUW' },
  { gameName: 'Annie IRL', tagLine: 'EUW', region: 'EUW' },
]

function HomePage() {
  const { region } = useApiKey()
  const navigate = useNavigate()
  const recent = loadRecent()
  const chips = recent.length ? recent : DEFAULT_RECENT

  return (
    <div className="container">
      <section className="home-hero">
        <h1>Find any summoner</h1>
        <p>Search by Riot ID to see rank, champions and match history.</p>
        <SearchBar />
        <div className="home-recent">
          <span className="text-dim">Recent:</span>
          {chips.map((r) => (
            <button
              key={`${r.gameName}#${r.tagLine}`}
              className="chip"
              onClick={() => navigate(profilePath(r.region, r.gameName, r.tagLine))}
            >
              {r.gameName} #{r.tagLine}
            </button>
          ))}
        </div>
      </section>

      <section className="home-grid">
        <div className="card card-accent-blue home-ladder">
          <div className="card-head">
            <h2 className="card-title">Challenger · {region}</h2>
            <span className="card-meta">Ranked Solo/Duo</span>
          </div>
          <table className="mini-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Player</th>
                <th className="num">LP</th>
                <th className="num hide-sm">W / L</th>
                <th className="num">Win rate</th>
              </tr>
            </thead>
            <tbody>
              {LEADERBOARD.slice(0, 6).map((p) => (
                <tr key={p.name}>
                  <td className={p.rank <= 3 ? 'text-gold' : 'text-dim'}>{p.rank}</td>
                  <td>
                    <Link className="player-cell" to={profilePath(region, p.name, p.tag)}>
                      <Avatar name={p.name} color={p.color} />
                      {p.name}
                    </Link>
                  </td>
                  <td className="num text-gold">{p.lp} LP</td>
                  <td className="num text-muted hide-sm">{p.wins} / {p.losses}</td>
                  <td className="num"><span className="badge badge-blue">{p.winRate}%</span></td>
                </tr>
              ))}
            </tbody>
          </table>
          <Link to="/leaderboard" className="card-link">View full leaderboard <ArrowRightIcon width={13} height={13} /></Link>
        </div>

        <div className="card card-accent-gold">
          <div className="card-head">
            <h2 className="card-title">Free champion rotation</h2>
            <span className="card-meta">This week</span>
          </div>
          <div className="rotation-grid">
            {ROTATION.map((c) => (
              <div key={c.name} className="rotation-item">
                <Avatar name={c.name} color={c.color} size={42} round />
                <span>{c.name}</span>
              </div>
            ))}
          </div>
          <p className="card-meta" style={{ marginTop: 14 }}>Rotation resets every Tuesday.</p>
        </div>

        <div className="card card-accent-purple patch-card">
          <div className="card-head">
            <h2 className="card-title">Patch notes</h2>
            <span className="badge badge-blue">New</span>
          </div>
          <div className="patch-image">
            <span className="patch-version">{PATCH_NOTES.version}</span>
          </div>
          <p className="card-meta">{PATCH_NOTES.source} · {PATCH_NOTES.ago}</p>
          <h3 className="patch-title">{PATCH_NOTES.title}</h3>
          <p className="text-muted patch-summary">{PATCH_NOTES.summary}</p>
          <a href={PATCH_NOTES.url} target="_blank" rel="noreferrer" className="card-link">
            Read on leagueoflegends.com <ArrowRightIcon width={13} height={13} />
          </a>
        </div>
      </section>
    </div>
  )
}

export default HomePage
