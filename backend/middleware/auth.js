// Authentication middleware. Verifies the Bearer JWT, loads the user, and
// attaches it to req.user. Protected routes must sit behind this.

import { verifyToken } from '../helpers/jwt.js';
import { fail } from '../helpers/apiResponse.js';
import User from '../models/User.js';

export async function authenticate(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;
    if (!token) return fail(res, 401, 'Authentication required');

    const decoded = verifyToken(token);
    const user = await User.findById(decoded.id);
    if (!user) return fail(res, 401, 'User no longer exists');

    req.user = user;
    next();
  } catch {
    return fail(res, 401, 'Invalid or expired token');
  }
}

export default authenticate;
