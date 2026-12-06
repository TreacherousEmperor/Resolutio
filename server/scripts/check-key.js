// Ověří Riot API klíč přímo proti Riotu, bez frontendu a bez Expressu.
// Použití:  npm run check-key -- RGAPI-xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx [EUW]
// Bez argumentu vezme RIOT_API_KEY z .env.
const config = require('../src/config');
const { resolveRegion } = require('../src/utils/regions');

const key = (process.argv[2] || config.riotApiKey || '').trim();
const region = resolveRegion(process.argv[3] || 'EUW');

if (!key) {
  console.error('Chybí klíč. Použití: npm run check-key -- RGAPI-... [EUW]');
  process.exit(1);
}

(async () => {
  console.log(`Klíč: ${key.slice(0, 10)}…${key.slice(-4)} (délka ${key.length}, má být 42), region ${region.code}`);
  for (const path of ['/lol/platform/v3/champion-rotations', '/lol/status/v4/platform-data']) {
    const res = await fetch(`https://${region.platform}.api.riotgames.com${path}`, { headers: { 'X-Riot-Token': key } });
    const body = await res.text();
    console.log(`${res.status} ${path}\n   ${body.slice(0, 160)}`);
  }
})().catch((err) => {
  console.error('Riot API není dostupné:', err.message);
  process.exit(1);
});
