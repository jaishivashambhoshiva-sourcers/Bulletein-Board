// Authorization middleware. `permit('approve')` blocks the route unless the
// authenticated user's role has that capability in the permission matrix.

import { can } from '../config/constants.js';
import { fail } from '../helpers/apiResponse.js';

export function permit(permission) {
  return (req, res, next) => {
    if (!req.user) return fail(res, 401, 'Authentication required');
    if (!can(req.user.role, permission)) {
      return fail(res, 403, `Your role (${req.user.role}) lacks the "${permission}" permission`);
    }
    next();
  };
}

export default permit;
