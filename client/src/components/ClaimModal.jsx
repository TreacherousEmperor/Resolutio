import { useEffect, useState } from 'react'
import Modal from './Modal.jsx'
import { ClockIcon, ShieldIcon } from './Icons.jsx'

const CHECK_SECONDS = 10 * 60

// Ověření vlastnictví profilu: hráč si nastaví danou ikonu a my ji zkontrolujeme
// přes summoner-v4 (samotná kontrola přijde s účty v další fázi).
function ClaimModal({ gameName, tagLine, onClose }) {
  const [left, setLeft] = useState(CHECK_SECONDS)
  const [note, setNote] = useState('')

  useEffect(() => {
    const t = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000)
    return () => clearInterval(t)
  }, [])

  const mm = String(Math.floor(left / 60)).padStart(2, '0')
  const ss = String(left % 60).padStart(2, '0')

  return (
    <Modal title="Claim this profile" icon={<ShieldIcon width={18} height={18} />} onClose={onClose} width={470}>
      <p className="text-muted">
        Prove that {gameName} #{tagLine} is your account. It takes about a minute and only needs your League client.
      </p>

      <ol className="claim-steps">
        <li><span>1</span>Open League of Legends and go to your profile.</li>
        <li>
          <span>2</span>
          <div>
            Change your profile icon to this one:
            <div className="claim-icon">
              <div className="claim-icon-img" />
              <div>
                <strong>Profile icon #23</strong>
                <p className="text-muted small">A free starter icon every account owns.</p>
              </div>
            </div>
          </div>
        </li>
        <li><span>3</span>Come back and press Verify. We check your current icon through the Riot API.</li>
      </ol>

      <div className="claim-timer">
        <ClockIcon width={14} height={14} /> This check expires in {mm}:{ss}
      </div>

      <div className="claim-actions">
        <button className="btn btn-lg" onClick={onClose}>Cancel</button>
        <button
          className="btn btn-primary btn-lg"
          disabled={left === 0}
          onClick={() => setNote('Verification needs an account, which comes in the next part of the project.')}
        >
          Verify
        </button>
      </div>
      {note && <p className="form-note">{note}</p>}

      <p className="modal-foot">
        You can change your icon back after verifying. You need to be logged in to claim a profile.
      </p>
    </Modal>
  )
}

export default ClaimModal
