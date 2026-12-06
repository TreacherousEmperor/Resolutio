import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Avatar from '../components/Avatar.jsx'
import ClaimModal from '../components/ClaimModal.jsx'
import SummonerNotFound from '../components/SummonerNotFound.jsx'
import { RefreshIcon, ShieldIcon } from '../components/Icons.jsx'
import { apiGet, errorRoute, parseRiotId } from '../api/client.js'
import { latestVersion, profileIconUrl } from '../api/ddragon.js'
import { useApiKey } from '../context/ApiKeyContext.jsx'
import { DEMO_PROFILE, ITEM_COLORS } from '../data/mock.js'
import '../styles/profile.css'

const FILTERS = ['All', 'Ranked Solo', 'Flex', 'ARAM']

// Profil hráče. Riot ID se ověří přes backend (GET /api/account/:gameName/:tagLine).
// Úroveň a ikona jdou ze summoner-v4. Rank, šampioni a zápasy jsou zatím ukázková data.
function ProfilePage() {
  const { region, riotId } = useParams()
  const { apiKey, expired } = useApiKey()
  const navigate = useNavigate()
  const id = parseRiotId(decodeURIComponent(riotId))

  const [state, setState] = useState({ status: 'loading' })
  const [filter, setFilter] = useState('All')
  const [claimOpen, setClaimOpen] = useState(false)
  const [reload, setReload] = useState(0)

  useEffect(() => {
    if (!id) return
    let cancelled = false

    async function load() {
      setState({ status: 'loading' })
      try {
        const account = await apiGet(`/account/${encodeURIComponent(id.gameName)}/${encodeURIComponent(id.tagLine)}`, {
          apiKey,
          region,
        })
        const [summoner, version] = await Promise.all([
          apiGet(`/summoner/${account.puuid}`, { apiKey, region }).catch(() => null),
          latestVersion(),
        ])
        if (!cancelled) setState({ status: 'ok', account, summoner, version, loadedAt: new Date() })
      } catch (err) {
        if (cancelled) return
        if (err.code === 'SUMMONER_NOT_FOUND') setState({ status: 'not-found' })
        else navigate(errorRoute(err, expired), { state: { retryAfter: err.retryAfter, message: err.message } })
      }
    }
    load()
    return () => {
      cancelled = true
    }
    // id je odvozené z riotId, proto stačí riotId v závislostech
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [riotId, region, apiKey, reload])

  if (!id || state.status === 'not-found') {
    return <SummonerNotFound gameName={id?.gameName || riotId} tagLine={id?.tagLine || ''} region={region} />
  }

  if (state.status === 'loading') {
    return (
      <div className="container profile-loading">
        <div className="spinner" aria-hidden="true" />
        <p className="text-muted">Looking up {id.gameName} #{id.tagLine} on {region}…</p>
      </div>
    )
  }

  const { account, summoner } = state
  const profile = DEMO_PROFILE
  const level = summoner?.summonerLevel ?? profile.level
  const iconUrl = summoner ? profileIconUrl(state.version, summoner.profileIconId) : null
  const matches = profile.matches.filter((m) => {
    if (filter === 'All') return true
    if (filter === 'Flex') return m.queue === 'Ranked Flex'
    return m.queue === filter
  })

  return (
    <div className="container">
      <section className="profile-head">
        <div className="profile-icon">
          {iconUrl ? <img src={iconUrl} alt="" onError={(e) => (e.currentTarget.style.display = 'none')} /> : null}
          <span className="profile-level">{level}</span>
        </div>
        <div className="profile-name">
          <h1>
            {account.gameName} <span className="profile-tag">#{account.tagLine}</span>
          </h1>
          <div className="profile-meta">
            <span className="badge badge-blue">{region}</span>
            <span className="text-muted">Last updated {state.loadedAt.toLocaleTimeString()}</span>
            <span className="badge badge-muted">Unclaimed profile</span>
          </div>
        </div>
        <div className="profile-actions">
          <button className="btn btn-lg" onClick={() => setReload((n) => n + 1)}>
            <RefreshIcon /> Update
          </button>
          <button className="btn btn-lg btn-outline-gold" onClick={() => setClaimOpen(true)}>
            <ShieldIcon /> Claim this profile
          </button>
        </div>
      </section>

      <p className="sample-note">
        Rank, champions and matches below are sample data for now. They will come from the Riot API in the next part of
        the project.
      </p>

      <section className="profile-grid">
        <aside className="profile-side">
          {profile.ranked.map((r) => (
            <div key={r.queue} className="card rank-card">
              <h2 className="card-title">{r.queue}</h2>
              <div className="rank-body">
                <span className="rank-emblem" style={{ background: r.emblem }} />
                <div className="rank-tier">
                  <p className="rank-name">{r.tier}</p>
                  <p className="text-gold">{r.lp.toLocaleString('en')} LP</p>
                </div>
                <div className="rank-record">
                  <p className="text-muted">{r.wins}W {r.losses}L</p>
                  <p className="text-blue">{Math.round((r.wins / (r.wins + r.losses)) * 100)}% win rate</p>
                </div>
              </div>
            </div>
          ))}

          <div className="card">
            <div className="card-head">
              <h2 className="card-title">Top champions</h2>
              <span className="card-meta">Mastery</span>
            </div>
            <ul className="champ-list">
              {profile.champions.map((c) => (
                <li key={c.name}>
                  <Avatar name={c.name} color={c.color} size={30} round />
                  <span className="champ-name">{c.name}</span>
                  <span className="text-dim small">Level {c.level}</span>
                  <span className="text-gold small">{c.points.toLocaleString('en')} pts</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <div className="matches">
          <div className="matches-head">
            <h2 className="card-title">Match history</h2>
            <div className="segmented">
              {FILTERS.map((f) => (
                <button key={f} className={filter === f ? 'active' : ''} onClick={() => setFilter(f)}>{f}</button>
              ))}
            </div>
          </div>

          {matches.length === 0 && <p className="text-muted">No {filter} games in recent history.</p>}

          {matches.map((m, i) => (
            <article key={i} className={`match ${m.win ? 'match-win' : 'match-loss'}`}>
              <div className="match-result">
                <p className="match-outcome">{m.win ? 'Victory' : 'Defeat'}</p>
                <p className="text-muted small">{m.queue}</p>
                <p className="text-dim small">{m.ago} · {m.duration}</p>
              </div>
              <Avatar name={m.champion} color={m.color} size={44} />
              <div className="match-kda">
                <p className="kda">{m.k} / {m.d} / {m.a}</p>
                <p className="text-gold small">{((m.k + m.a) / Math.max(1, m.d)).toFixed(2)} KDA</p>
              </div>
              <div className="match-cs">
                <p>{m.cs} CS</p>
                <p className="text-dim small">{m.champion}</p>
              </div>
              <div className="match-items" aria-hidden="true">
                {ITEM_COLORS.map((c) => <span key={c} style={{ background: c }} />)}
                <span className="empty" />
                <span className="trinket" />
              </div>
            </article>
          ))}
        </div>
      </section>

      {claimOpen && (
        <ClaimModal gameName={account.gameName} tagLine={account.tagLine} onClose={() => setClaimOpen(false)} />
      )}
    </div>
  )
}

export default ProfilePage
