import RiotNotice from '../components/RiotNotice.jsx'
import '../styles/about.css'

const STEPS = [
  { n: 1, tone: 'gold', title: 'Connect your key', text: 'Paste a personal Riot API key from developer.riotgames.com. It is stored only in your browser.' },
  { n: 2, tone: 'blue', title: 'Search a summoner', text: 'Look up any Riot ID to see rank, champion mastery and recent matches.' },
  { n: 3, tone: 'purple', title: 'Claim your profile', text: 'Make an account and verify your League account by changing your profile icon.' },
]

const STACK = ['React', 'Vite', 'Node.js', 'Express', 'MariaDB', 'Riot Games API']

function AboutPage() {
  return (
    <div className="container">
      <header className="page-header">
        <p className="eyebrow">About</p>
        <h1 className="about-title">Stats for any summoner, on your own key.</h1>
        <p>
          Resolutio is a League of Legends stats tracker built as a school project (ročníková práce). Instead of a shared
          server key, every user connects their own personal Riot API key, so the app stays small, free and within Riot’s
          rules.
        </p>
      </header>

      <section className="about-steps">
        {STEPS.map((s) => (
          <div key={s.n} className={`card about-step about-step-${s.tone}`}>
            <span className="about-num">{s.n}</span>
            <h2>{s.title}</h2>
            <p className="text-muted">{s.text}</p>
          </div>
        ))}
      </section>

      <section className="about-row">
        <div className="card">
          <h2 className="card-title">Built with</h2>
          <div className="about-stack">
            {STACK.map((t) => <span key={t} className="chip">{t}</span>)}
          </div>
        </div>
        <div className="card">
          <h2 className="card-title">Who made it</h2>
          <p className="text-muted" style={{ marginTop: 10 }}>
            Made by Bao as a school year project. Found a bug or have an idea? Open an issue on GitHub.
          </p>
        </div>
      </section>

      <RiotNotice />
    </div>
  )
}

export default AboutPage
