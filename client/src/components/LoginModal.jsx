import { useState } from 'react'
import Modal from './Modal.jsx'

// Přihlášení / registrace. Zatím jen rozhraní: účty a databáze (MariaDB)
// přijdou v další fázi projektu.
function LoginModal({ initialMode = 'login', onClose }) {
  const [mode, setMode] = useState(initialMode)
  const [sent, setSent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSent(true)
  }

  return (
    <Modal title={mode === 'login' ? 'Welcome back' : 'Create an account'} onClose={onClose}>
      <div className="segmented segmented-full">
        <button className={mode === 'login' ? 'active' : ''} onClick={() => { setMode('login'); setSent(false) }}>Log in</button>
        <button className={mode === 'signup' ? 'active' : ''} onClick={() => { setMode('signup'); setSent(false) }}>Sign up</button>
      </div>

      <form className="modal-form" onSubmit={handleSubmit}>
        <div>
          <label className="field-label" htmlFor="auth-email">Email</label>
          <input id="auth-email" className="input" type="email" placeholder="you@example.com" required />
        </div>
        <div>
          <div className="field-label-row">
            <label className="field-label" htmlFor="auth-password">Password</label>
            {mode === 'login' && <button type="button" className="link-btn small">Forgot password?</button>}
          </div>
          <input id="auth-password" className="input" type="password" placeholder="••••••••" required minLength={8} />
        </div>
        <button className="btn btn-primary btn-lg btn-block" type="submit">
          {mode === 'login' ? 'Log in' : 'Sign up'}
        </button>
        {sent && <p className="form-note">Accounts aren’t available yet. They come with the database part of the project.</p>}
      </form>

      <p className="modal-foot">
        An account lets you claim your League profile. Your Riot API key stays separate and is never stored by us.
      </p>
    </Modal>
  )
}

export default LoginModal
