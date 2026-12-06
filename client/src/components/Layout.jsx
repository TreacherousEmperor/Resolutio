import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import LoginModal from './LoginModal.jsx'

// Společný rámec stránek: navigace nahoře, obsah, patička dole.
function Layout() {
  const [authMode, setAuthMode] = useState(null)
  const { pathname, hash } = useLocation()

  // Po přechodu na jinou stránku skočit nahoru (nebo na kotvu #...).
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <div className="app-shell">
      <Navbar onAuth={setAuthMode} />
      <main className="app-main">
        <Outlet />
      </main>
      <Footer />
      {authMode && <LoginModal initialMode={authMode} onClose={() => setAuthMode(null)} />}
    </div>
  )
}

export default Layout
