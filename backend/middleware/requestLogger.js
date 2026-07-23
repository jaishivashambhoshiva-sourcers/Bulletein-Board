// HTTP request logging via morgan. Concise 'dev' format outside production,
// 'combined' in production.

import morgan from 'morgan';
import { isProd } from '../config/env.js';

export const requestLogger = morgan(isProd ? 'combined' : 'dev');

export default requestLogger;
