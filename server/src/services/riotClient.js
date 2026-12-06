// riotFetch: jediné místo, kde server volá Riot Games API.
// Klíč bere z hlavičky požadavku (klíč uživatele) nebo z .env (RIOT_API_KEY).
// Chyby od Riotu převádí na HttpError se srozumitelným kódem pro frontend.
const config = require('../config');
const HttpError = require('../utils/HttpError');

const RIOT_ERRORS = {
  400: ['RIOT_BAD_REQUEST', 'Riot API odmítlo požadavek (špatný formát).'],
  401: ['API_KEY_MISSING', 'Chybí Riot API klíč.'],
  403: ['API_KEY_INVALID', 'Riot API klíč je neplatný nebo vypršel.'],
  404: ['NOT_FOUND', 'Riot API nic nenašlo.'],
  429: ['RATE_LIMITED', 'Byl překročen limit požadavků na Riot API.'],
};

async function riotFetch(host, path, apiKey) {
  const key = (apiKey || config.riotApiKey).trim();
  if (!key) throw new HttpError(401, ...RIOT_ERRORS[401]);

  let res;
  try {
    res = await fetch(`https://${host}.api.riotgames.com${path}`, {
      headers: { 'X-Riot-Token': key },
      signal: AbortSignal.timeout(10000),
    });
  } catch (err) {
    throw new HttpError(502, 'RIOT_UNREACHABLE', `Riot API není dostupné: ${err.message}`);
  }

  if (res.ok) return res.json();

  // Pro ladění vypíšeme, co přesně Riot odpověděl (bez klíče).
  const body = await res.text().catch(() => '');
  console.warn(`Riot ${res.status} na ${host}${path} (klíč ${key.slice(0, 10)}…${key.slice(-4)}, délka ${key.length}): ${body.slice(0, 200)}`);

  const known = RIOT_ERRORS[res.status];
  if (res.status === 429) {
    const retryAfter = Number(res.headers.get('retry-after')) || 10;
    throw new HttpError(429, ...known, { retryAfter });
  }
  if (known) throw new HttpError(res.status, ...known);
  throw new HttpError(502, 'RIOT_ERROR', `Riot API vrátilo chybu ${res.status}.`);
}

module.exports = { riotFetch };
