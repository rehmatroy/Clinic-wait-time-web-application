/**
 * Centralized error handler. Ensures the API always responds with a
 * consistent JSON error shape instead of leaking stack traces or
 * returning an HTML error page, so the frontend can reliably detect
 * and display API failures.
 */
function errorHandler(err, req, res, next) { // eslint-disable-line no-unused-vars
  console.error('Unhandled error:', err.message);

  // Mongoose "CastError" happens when clinicId isn't a valid ObjectId.
  if (err.name === 'CastError') {
    return res.status(400).json({ error: 'Invalid clinic identifier.' });
  }

  return res.status(500).json({ error: 'Something went wrong. Please try again.' });
}

module.exports = errorHandler;
