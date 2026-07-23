// Central error handler + 404 fallback. Normalises common Mongoose errors into
// clean HTTP responses and hides stack traces in production.

import { isProd } from '../config/env.js';
import { fail } from '../helpers/apiResponse.js';

export function notFound(req, res) {
  return fail(res, 404, `Route not found: ${req.method} ${req.originalUrl}`);
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  // eslint-disable-next-line no-console
  console.error('[error]', err.message);

  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map((e) => e.message);
    return fail(res, 400, 'Validation failed', errors);
  }
  if (err.name === 'CastError') {
    return fail(res, 400, `Invalid ${err.path}: ${err.value}`);
  }
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || 'field';
    return fail(res, 409, `Duplicate value for ${field}`);
  }

  const status = err.status || 500;
  return res.status(status).json({
    success: false,
    message: err.message || 'Internal server error',
    ...(isProd ? {} : { stack: err.stack }),
  });
}
