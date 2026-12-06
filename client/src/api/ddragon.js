// Data Dragon: veřejné obrázky od Riotu (ikony, šampioni). Nepotřebuje API klíč.
const FALLBACK_VERSION = '15.24.1'
let versionPromise

export function latestVersion() {
  versionPromise ??= fetch('https://ddragon.leagueoflegends.com/api/versions.json')
    .then((res) => res.json())
    .then((list) => list[0])
    .catch(() => FALLBACK_VERSION)
  return versionPromise
}

export function profileIconUrl(version, iconId) {
  return `https://ddragon.leagueoflegends.com/cdn/${version}/img/profileicon/${iconId}.png`
}
