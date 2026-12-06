// GET /api/health: kontrola, že backend běží (používá frontend i vývojář).
const { Router } = require('express');
const config = require('../config');

const router = Router();

router.get('/health', (req, res) => {
  res.json({
    ok: true,
    uptime: Math.round(process.uptime()),
    riotKeyConfigured: Boolean(config.riotApiKey),
    time: new Date().toISOString(),
  });
});

module.exports = router;
