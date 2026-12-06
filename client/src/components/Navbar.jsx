import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import Logo from './Logo.jsx'
import KeyStatus from './KeyStatus.jsx'
import { CloseIcon, MenuIcon } from './Icons.jsx'
import { PATCH_NOTES } from '../data/mock.js'

const LINKS = [
  { to: '/home', label: 'Home' },
  { to: '/leaderboard', label: 'Leaderboard' },
  { href: PATCH_NOTES.url, label: 'Patch notes' },
  { to: '/about', label: 'About' },
]

function NavItems({ onNavigate }) {
  return LINKS.map((link) =>
    link.href ? (
      <a key={link.label} href={link.href} target="_blank" rel="noreferrer" onClick={onNavigate}>
        {link.label}
      </a>
    ) : (
      <NavLink key={link.label} to={link.to} onClick={onNavigate}>
        {link.label}
      </NavLink>
    ),
  )
}

function Navbar({ onAuth }) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Logo />
        <nav className="navbar-links" aria-label="Main">
          <NavItems />
        </nav>

        <div className="navbar-actions">
          <KeyStatus />
          <button className="btn" onClick={() => onAuth('login')}>Log in</button>
          <button className="btn btn-primary" onClick={() => onAuth('signup')}>Sign up</button>
        </div>

        <div className="navbar-mobile">
          <KeyStatus compact />
          <button
            className="icon-btn"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon width={20} height={20} /> : <MenuIcon width={20} height={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="mobile-menu">
          <nav className="container" aria-label="Mobile">
            <NavItems onNavigate={close} />
            <NavLink to="/settings" onClick={close}>Settings</NavLink>
            <div className="mobile-menu-actions">
              <button className="btn btn-block" onClick={() => { close(); onAuth('login') }}>Log in</button>
              <button className="btn btn-primary btn-block" onClick={() => { close(); onAuth('signup') }}>Sign up</button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}

export default Navbar
