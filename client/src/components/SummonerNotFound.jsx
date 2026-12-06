import StatusPage from './StatusPage.jsx'
import SearchBar from './SearchBar.jsx'
import { UserSearchIcon } from './Icons.jsx'

// Hráč s tímto Riot ID v regionu neexistuje.
function SummonerNotFound({ gameName, tagLine, region }) {
  const full = tagLine ? `${gameName} #${tagLine}` : gameName
  return (
    <StatusPage icon={<UserSearchIcon />} eyebrow="Summoner not found" title={`We couldn’t find ${full}`}>
      <p className="status-text">
        There’s no player with that Riot ID on {region}. Check the spelling and the tag after the #, or try another
        region.
      </p>
      <SearchBar key={full} initialValue={full} size="md" />
    </StatusPage>
  )
}

export default SummonerNotFound
