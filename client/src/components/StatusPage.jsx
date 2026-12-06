// Šablona pro chybové stránky: ikona, štítek, nadpis, text a akce.
// tone = gold | blue | red (barva záře a ikony).
function StatusPage({ icon, eyebrow, title, children, tone = 'gold', big }) {
  return (
    <section className={`status-page status-${tone}`}>
      <div className="status-glow" aria-hidden="true" />
      <div className="container status-inner">
        {big ? <p className="status-big">{big}</p> : <div className="status-icon">{icon}</div>}
        <p className="status-eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {children}
      </div>
    </section>
  )
}

export default StatusPage
