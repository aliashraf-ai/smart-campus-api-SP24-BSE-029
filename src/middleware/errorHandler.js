// Central error handler. Express recognises it by its four parameters.
function errorHandler(err, req, res, _next) {
  // A malformed id (e.g. /api/requests/abc) is bad input, not a server error.
  const isBadId = err.name === 'CastError';
  const status = isBadId ? 400 : err.status || err.statusCode || 500;
  const message = isBadId ? 'Invalid id' : err.message;

  if (status >= 500) {
    console.error(err);
  }

  res.status(status).json({
    message,
    // Stack traces are for development only; do not leak them in production.
    stack: process.env.NODE_ENV === 'production' ? undefined : err.stack,
  });
}

module.exports = errorHandler;
