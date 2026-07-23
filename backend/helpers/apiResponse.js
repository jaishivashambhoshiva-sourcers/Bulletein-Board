// Consistent JSON envelope helpers so every endpoint responds the same shape:
//   success: { success: true, data, message? }
//   error:   { success: false, message, errors? }

export function ok(res, data = null, message) {
  return res.json({ success: true, ...(message ? { message } : {}), data });
}

export function created(res, data = null, message = 'Created') {
  return res.status(201).json({ success: true, message, data });
}

export function fail(res, status, message, errors) {
  return res.status(status).json({ success: false, message, ...(errors ? { errors } : {}) });
}
