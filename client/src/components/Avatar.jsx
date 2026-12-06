// Barevný čtvereček s počátečním písmenem (zástupce za ikonu hráče/šampiona).
function Avatar({ name, color, size = 26, round = false }) {
  return (
    <span
      className={`avatar${round ? ' avatar-round' : ''}`}
      style={{ background: color, width: size, height: size, fontSize: size * 0.42 }}
      aria-hidden="true"
    >
      {name.charAt(0).toUpperCase()}
    </span>
  )
}

export default Avatar
