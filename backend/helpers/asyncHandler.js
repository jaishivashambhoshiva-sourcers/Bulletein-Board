// Wraps an async route handler so thrown errors / rejected promises flow to the
// central error middleware instead of crashing the process.

export const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

export default asyncHandler;
