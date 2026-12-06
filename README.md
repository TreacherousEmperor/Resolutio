# Resolutio

A League of Legends stats and match-tracking web application, inspired by op.gg and u.gg.

Resolutio lets players fetch their stats by inserting their personal API key to view match history, champion statistics, rank progress, and other performance data - similar to tools like op.gg or u.gg, but built as an personal project for school.

## Status

Currently aiming for it to be a web application for a school project, running on a personal Riot Developer API key (limits current usage to development-scale traffic).

## Roadmap this year

- [ ] Learn Riot's API and data structures
- [ ] Design frontend in Figma
- [ ] Implement login and Riot API key integration
- [ ] Display match stats, win rates, and related metrics
- [ ] Integrate frontend and backend into a working application
      
## Roadmap for next year

- [ ] Upgrade to a production Riot API key for larger-scale use
- [ ] Package as a desktop client (Electron)
- [ ] In-game overlay for live stats (Itero-like?)

## Tech Stack

- **Frontend:** React (planned Electron packaging for desktop)
- **Backend:** Node.js - handles API requests, data processing, and communication with the database
- **Data Source:** Riot Games Developer API
- **Database:** MariaDB

## Running locally

You need Node.js 20 or newer.

```bash
# 1. Backend (http://localhost:3001)
cd server
cp .env.example .env      # optional: put your RIOT_API_KEY here
npm install
npm run dev

# 2. Frontend (http://localhost:5173), in a second terminal
cd client
npm install
npm run dev
```

Open http://localhost:5173, pick a region and paste your Riot development key from
[developer.riotgames.com](https://developer.riotgames.com). The key is kept in the browser's
localStorage and sent to the backend in the `X-Riot-Token` header with each request.

### Key not accepted?

Check the key straight against Riot, without the frontend:

```bash
cd server
npm run check-key -- RGAPI-your-key EUW
```

`200` means the key works. `401`/`403` means Riot rejects the key itself. The server terminal also
prints Riot's answer whenever a request fails.

## Project structure

```
client/                     React + Vite frontend
  src/
    api/                    fetch helpers for the backend, Data Dragon, recent searches
    components/             Navbar, Footer, Layout, SearchBar, KeyForm, modals, ...
    context/ApiKeyContext   stores the Riot API key in the browser
    data/mock.js            sample data used until real endpoints are wired up
    pages/                  one file per screen from the Figma design
    styles/                 global tokens + one CSS file per page
server/                     Node.js + Express backend
  index.js                  starts the server
  src/
    app.js                  Express app (middleware + routes)
    config.js               reads .env
    routes/                 health + Riot test endpoints
    services/riotClient.js  riotFetch: the only place that calls the Riot API
    middleware/             request log, 404, error handler
    utils/                  region mapping, HttpError
```

## Pages

| Path | Screen |
| --- | --- |
| `/` | Gate: connect your Riot API key (entry point) |
| `/home` | Summoner search, Challenger top 6, free rotation, patch notes |
| `/summoner/:region/:name-:tag` | Profile (rank, top champions, match history, claim modal) |
| `/leaderboard` | Leaderboard with region, queue and tier filters |
| `/settings` | Account settings and API key |
| `/about`, `/terms`, `/privacy` | About, Terms of Service, Privacy Policy |
| `/error/key-expired`, `/error/invalid-key`, `/error/rate-limit`, `/error` | Error screens |
| anything else | 404 |

## API endpoints

All responses are JSON. Errors look like `{ "error": { "code": "...", "message": "..." } }`.
Riot endpoints take `?region=EUW` (default EUW) and use the `X-Riot-Token` header, or `RIOT_API_KEY` from `.env`.

| Method | Path | What it does |
| --- | --- | --- |
| GET | `/api/health` | Server is running |
| GET | `/api/key/check` | Checks the API key (champion-v3) |
| GET | `/api/account/:gameName/:tagLine` | Riot ID to PUUID (account-v1) |
| GET | `/api/summoner/:puuid` | Level and profile icon (summoner-v4) |
| GET | `/api/rotation` | Free champion rotation (champion-v3) |
| GET | `/api/leaderboard?queue=RANKED_SOLO_5x5` | Top of the Challenger league (league-v4) |

Error codes: `API_KEY_MISSING` (401), `API_KEY_INVALID` (403), `SUMMONER_NOT_FOUND` (404),
`RATE_LIMITED` (429, with `retryAfter`), `UNKNOWN_REGION` (400), `RIOT_UNREACHABLE` (502).
