// Jednotný formát chyb pro frontend: { error: { code, message, retryAfter? } }.
// Express 5 sem automaticky posílá i chyby z async handlerů.
// eslint-disable-next-line no-unused-vars
module.exports = function errorHandler(err, req, res, next) {
  const status = err.status || 500;
  if (status >= 500) console.error(err);

  if (err.retryAfter) res.set('Retry-After', String(err.retryAfter));

  res.status(status).json({
    error: {
      code: err.code || 'INTERNAL_ERROR',
      message: status >= 500 && !err.code ? 'Něco se pokazilo na serveru.' : err.message,
      ...(err.retryAfter ? { retryAfter: err.retryAfter } : {}),
    },
  });
};
