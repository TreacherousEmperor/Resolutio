// Všechny API routy pod /api.
const { Router } = require('express');

const router = Router();

router.use(require('./health'));
router.use(require('./riot'));

module.exports = router;
