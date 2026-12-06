import { useEffect, useState } from 'react'
import RiotNotice from './RiotNotice.jsx'

// Společné rozložení pro Terms of Service a Privacy Policy:
// obsah ("On this page") vlevo, sekce vpravo.
function LegalPage({ title, sections }) {
  const [active, setActive] = useState(sections[0].id)

  // Zvýraznit sekci, která je právě vidět.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting)
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-20% 0px -70% 0px' },
    )
    sections.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [sections])

  return (
    <div className="container">
      <header className="page-header">
        <p className="eyebrow">Legal</p>
        <h1>{title}</h1>
        <p>Last updated 27 November 2026. This is a school project, so the text is short and written in plain language.</p>
      </header>

      <div className="legal-layout">
        <nav className="card legal-toc" aria-label="On this page">
          <p className="eyebrow">On this page</p>
          {sections.map((s, i) => (
            <a key={s.id} href={`#${s.id}`} className={active === s.id ? 'active' : ''}>
              {i + 1}. {s.title}
            </a>
          ))}
        </nav>

        <article className="legal-body">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id}>
              <h2>{i + 1}. {s.title}</h2>
              {s.paragraphs.map((p) => <p key={p}>{p}</p>)}
            </section>
          ))}
          <RiotNotice />
        </article>
      </div>
    </div>
  )
}

export default LegalPage
