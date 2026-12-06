// Jednoduchý log každého požadavku: metoda, cesta, status a doba trvání.
module.exports = function requestLogger(req, res, next) {
  const start = Date.now();
  res.on('finish', () => {
    console.log(`${req.method} ${req.originalUrl} ${res.statusCode} ${Date.now() - start}ms`);
  });
  next();
};
