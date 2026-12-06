// Centrální konfigurace z .env, aby se process.env nečetl po celém projektu.
require('dotenv').config();

module.exports = {
  port: Number(process.env.PORT) || 3001,
  clientOrigin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  riotApiKey: process.env.RIOT_API_KEY || '',
};
