import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Avatar from '../components/Avatar.jsx'
import RegionSelect from '../components/RegionSelect.jsx'
import { SearchIcon } from '../components/Icons.jsx'
import { profilePath } from '../api/client.js'
import { useApiKey } from '../context/ApiKeyContext.jsx'
import { LEADERBOARD } from '../data/mock.js'
import '../styles/leaderboard.css'

const PAGE_SIZE = 10
const QUEUES = ['Ranked Solo/Duo', 'Ranked Flex']
const TIERS = ['Challenger', 'Grandmaster', 'Master']

// Žebříček hráčů. Data jsou zatím ukázková; backend už má testovací
// endpoint GET /api/leaderboard, který vrací skutečnou Challenger ligu.
function LeaderboardPage() {
  const { region, setRegion } = useApiKey()
  const [queue, setQueue] = useState(QUEUES[0])
  const [tier, setTier] = useState(TIERS[0])
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)

  const filtered = useMemo(
    () => LEADERBOARD.filter((p) => p.name.toLowerCase().includes(query.trim().toLowerCase())),
    [query],
  )
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const current = Math.min(page, pages)
  const rows = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE)

  return (
    <div className="container">
      <header className="page-header">
        <h1>Leaderboard</h1>
        <p>The best players in each region, from Master to Challenger.</p>
      </header>

      <div className="lb-filters">
        <div className="lb-region card">
          <RegionSelect value={region} onChange={setRegion} id="lb-region" />
        </div>
        <div className="segmented">
          {QUEUES.map((q) => (
            <button key={q} className={queue === q ? 'active' : ''} onClick={() => setQueue(q)}>{q}</button>
          ))}
        </div>
        <div className="segmented">
          {TIERS.map((t) => (
            <button key={t} className={tier === t ? 'active' : ''} onClick={() => setTier(t)}>{t}</button>
          ))}
        </div>
        <label className="lb-search">
          <SearchIcon />
          <input
            value={query}
            onChange={(e) => { setQuery(e.target.value); setPage(1) }}
            placeholder="Find a player on this list"
            aria-label="Find a player on this list"
          />
        </label>
      </div>

      <div className="card lb-table-wrap">
        <table className="lb-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Player</th>
              <th className="hide-md">Tier</th>
              <th className="num">LP</th>
              <th className="num hide-sm">Wins</th>
              <th className="num hide-sm">Losses</th>
              <th>Win rate</th>
              <th className="hide-md">Most played</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((p) => (
              <tr key={p.name}>
                <td className={p.rank <= 3 ? 'text-gold' : 'text-dim'}>{p.rank}</td>
                <td>
                  <Link className="player-cell" to={profilePath(region, p.name, p.tag)}>
                    <Avatar name={p.name} color={p.color} />
                    <strong>{p.name}</strong>
                    <span className="text-dim hide-sm">#{p.tag}</span>
                  </Link>
                </td>
                <td className="hide-md"><span className="tier-dot" /> {tier}</td>
                <td className="num text-gold">{p.lp} LP</td>
                <td className="num text-blue hide-sm">{p.wins}</td>
                <td className="num text-red hide-sm">{p.losses}</td>
                <td>
                  <div className="wr">
                    <span className="wr-bar"><span style={{ width: `${p.winRate}%` }} /></span>
                    <span>{p.winRate}%</span>
                  </div>
                </td>
                <td className="hide-md">
                  <div className="most-played">
                    {p.mostPlayed.map(([l, c], i) => (
                      <span key={i} style={{ background: c }}>{l}</span>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr><td colSpan="8" className="text-muted lb-empty">No player called “{query}” on this list.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="lb-footer">
        <p className="text-muted">
          Showing {filtered.length ? (current - 1) * PAGE_SIZE + 1 : 0}–{Math.min(current * PAGE_SIZE, filtered.length)} of{' '}
          {filtered.length} {tier} players · sample data
        </p>
        <div className="pagination">
          <button disabled={current === 1} onClick={() => setPage(current - 1)} aria-label="Previous page">‹</button>
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <button key={n} className={n === current ? 'active' : ''} onClick={() => setPage(n)}>{n}</button>
          ))}
          <button disabled={current === pages} onClick={() => setPage(current + 1)} aria-label="Next page">›</button>
        </div>
      </div>
    </div>
  )
}

export default LeaderboardPage
