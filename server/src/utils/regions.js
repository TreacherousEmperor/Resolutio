// Riot API má dva druhy hostů:
// - platform (euw1, na1, ...) pro summoner-v4, league-v4, champion-v3, status-v4
// - regional (europe, americas, asia, sea) pro account-v1 a match-v5
// Frontend posílá krátký název regionu (EUW, NA, ...), tady ho převedeme.
const REGIONS = {
  EUW: { platform: 'euw1', regional: 'europe' },
  EUNE: { platform: 'eun1', regional: 'europe' },
  TR: { platform: 'tr1', regional: 'europe' },
  RU: { platform: 'ru', regional: 'europe' },
  ME: { platform: 'me1', regional: 'europe' },
  NA: { platform: 'na1', regional: 'americas' },
  BR: { platform: 'br1', regional: 'americas' },
  LAN: { platform: 'la1', regional: 'americas' },
  LAS: { platform: 'la2', regional: 'americas' },
  KR: { platform: 'kr', regional: 'asia' },
  JP: { platform: 'jp1', regional: 'asia' },
  OCE: { platform: 'oc1', regional: 'sea' },
  SG: { platform: 'sg2', regional: 'sea' },
  TW: { platform: 'tw2', regional: 'sea' },
  VN: { platform: 'vn2', regional: 'sea' },
};

function resolveRegion(code = 'EUW') {
  const region = REGIONS[String(code).toUpperCase()];
  return region ? { code: String(code).toUpperCase(), ...region } : null;
}

// account-v1 funguje jen na americas/asia/europe (každý z nich najde jakýkoli účet),
// proto pro SEA servery použijeme asia.
function accountRegional(region) {
  return region.regional === 'sea' ? 'asia' : region.regional;
}

module.exports = { REGIONS, resolveRegion, accountRegional };
