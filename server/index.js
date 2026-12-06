// Vstupní bod serveru: načte konfiguraci a spustí Express aplikaci.
const config = require('./src/config');
const app = require('./src/app');

app.listen(config.port, () => {
  console.log(`Server running on http://localhost:${config.port}`);
  if (!config.riotApiKey) {
    console.warn('RIOT_API_KEY není nastavený: Riot endpointy budou fungovat jen s klíčem z hlavičky X-Riot-Token.');
  }
});
