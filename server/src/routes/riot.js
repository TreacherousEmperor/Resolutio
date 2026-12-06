// Testovací endpointy pro Riot Games API. Slouží k ověření, že komunikace
// frontend -> backend -> Riot funguje. Region se posílá jako ?region=EUW.
//
// GET /api/key/check                         ověří API klíč (champion-v3)
// GET /api/account/:gameName/:tagLine        Riot ID -> PUUID (account-v1)
// GET /api/summoner/:puuid                   úroveň a ikona hráče (summoner-v4)
// GET /api/rotation                          free champion rotation (champion-v3)
// GET /api/leaderboard?queue=RANKED_SOLO_5x5 challenger liga (league-v4)
const { Router } = require('express');
const { riotFetch } = require('../services/riotClient');
const { resolveRegion, accountRegional } = require('../utils/regions');
const HttpError = require('../utils/HttpError');

const router = Router();
const QUEUES = ['RANKED_SOLO_5x5', 'RANKED_FLEX_SR'];

// Klíč uživatele z frontendu (hlavička X-Riot-Token); jinak se použije klíč z .env.
function userKey(req) {
  return req.get('x-riot-token')?.trim() || undefined;
}

function regionFrom(req) {
  const region = resolveRegion(req.query.region || 'EUW');
  if (!region) throw new HttpError(400, 'UNKNOWN_REGION', `Neznámý region: ${req.query.region}`);
  return region;
}

router.get('/key/check', async (req, res) => {
  const region = regionFrom(req);
  // champion-v3 funguje s každým vývojovým klíčem, proto je nejlepší na ověření.
  await riotFetch(region.platform, '/lol/platform/v3/champion-rotations', userKey(req));
  res.json({ ok: true, region: region.code, source: req.get('x-riot-token') ? 'header' : 'env' });
});

router.get('/account/:gameName/:tagLine', async (req, res) => {
  const region = regionFrom(req);
  const { gameName, tagLine } = req.params;
  const path = `/riot/account/v1/accounts/by-riot-id/${encodeURIComponent(gameName)}/${encodeURIComponent(tagLine)}`;

  try {
    const account = await riotFetch(accountRegional(region), path, userKey(req));
    res.json({ ...account, region: region.code });
  } catch (err) {
    if (err.code === 'NOT_FOUND') {
      throw new HttpError(404, 'SUMMONER_NOT_FOUND', `Hráč ${gameName} #${tagLine} neexistuje.`);
    }
    throw err;
  }
});

router.get('/summoner/:puuid', async (req, res) => {
  const region = regionFrom(req);
  const path = `/lol/summoner/v4/summoners/by-puuid/${encodeURIComponent(req.params.puuid)}`;
  const summoner = await riotFetch(region.platform, path, userKey(req));
  res.json({ ...summoner, region: region.code });
});

router.get('/rotation', async (req, res) => {
  const region = regionFrom(req);
  const rotation = await riotFetch(region.platform, '/lol/platform/v3/champion-rotations', userKey(req));
  res.json({ region: region.code, championIds: rotation.freeChampionIds });
});

router.get('/leaderboard', async (req, res) => {
  const region = regionFrom(req);
  const queue = req.query.queue || 'RANKED_SOLO_5x5';
  if (!QUEUES.includes(queue)) throw new HttpError(400, 'UNKNOWN_QUEUE', `Neznámá fronta: ${queue}`);

  const league = await riotFetch(region.platform, `/lol/league/v4/challengerleagues/by-queue/${queue}`, userKey(req));
  const players = league.entries
    .sort((a, b) => b.leaguePoints - a.leaguePoints)
    .slice(0, Number(req.query.limit) || 10)
    .map((e, i) => ({
      rank: i + 1,
      puuid: e.puuid,
      leaguePoints: e.leaguePoints,
      wins: e.wins,
      losses: e.losses,
      winRate: Math.round((e.wins / (e.wins + e.losses)) * 100),
    }));
  res.json({ region: region.code, queue, tier: league.tier, players });
});

module.exports = router;
