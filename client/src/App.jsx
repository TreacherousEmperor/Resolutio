import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import RequireKey from './components/RequireKey.jsx'
import GatePage from './pages/GatePage.jsx'
import HomePage from './pages/HomePage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
import LeaderboardPage from './pages/LeaderboardPage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import TermsPage from './pages/TermsPage.jsx'
import PrivacyPage from './pages/PrivacyPage.jsx'
import SettingsPage from './pages/SettingsPage.jsx'
import KeyExpiredPage from './pages/errors/KeyExpiredPage.jsx'
import InvalidKeyPage from './pages/errors/InvalidKeyPage.jsx'
import RateLimitPage from './pages/errors/RateLimitPage.jsx'
import GeneralErrorPage from './pages/errors/GeneralErrorPage.jsx'
import NotFoundPage from './pages/errors/NotFoundPage.jsx'

// Přehled všech stránek aplikace.
// "/" je vstupní brána (zadání Riot API klíče). Stránky uvnitř <RequireKey>
// jsou dostupné jen s uloženým klíčem, jinak se uživatel vrátí na bránu.
function App() {
  return (
    <Routes>
      <Route path="/" element={<GatePage />} />

      <Route element={<Layout />}>
        <Route element={<RequireKey />}>
          <Route path="/home" element={<HomePage />} />
          <Route path="/summoner/:region/:riotId" element={<ProfilePage />} />
          <Route path="/leaderboard" element={<LeaderboardPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>

        <Route path="/about" element={<AboutPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />

        <Route path="/error/key-expired" element={<KeyExpiredPage />} />
        <Route path="/error/invalid-key" element={<InvalidKeyPage />} />
        <Route path="/error/rate-limit" element={<RateLimitPage />} />
        <Route path="/error" element={<GeneralErrorPage />} />
        <Route path="/404" element={<NotFoundPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      <Route path="/index.html" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
