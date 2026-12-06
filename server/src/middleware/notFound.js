// Neznámá cesta pod /api vrátí JSON místo výchozí HTML stránky Expressu.
module.exports = function notFound(req, res) {
  res.status(404).json({ error: { code: 'ROUTE_NOT_FOUND', message: `Cesta ${req.originalUrl} neexistuje.` } });
};
