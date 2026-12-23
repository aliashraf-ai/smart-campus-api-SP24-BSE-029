// Central error handler. Express recognises it by its four parameters.
function errorHandler(err, req, res, _next) {
  // Malformed ids and failed schema validation are bad input, not server errors.
  const isBadId = err.name === 'CastError';
  const status = isBadId || err.name === 'ValidationError' ? 400 : err.status || err.statusCode || 500;

  let message = isBadId ? 'Invalid id' : err.message;
  if (status >= 500) {
    console.error(err);
    message = 'Internal server error';
  }

  // Stack traces and internal details are logged, never sent to the client.
  res.status(status).json({ message });
}

module.exports = errorHandler;
