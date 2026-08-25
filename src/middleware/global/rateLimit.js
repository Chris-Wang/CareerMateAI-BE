const config = require('../../utils/config');
const rateLimit = require('express-rate-limit');

// NOTE: the store is in-memory, so the limit applies per serverless instance,
// not globally. Move to a shared store (e.g. Redis) if you need a hard cap.
module.exports = rateLimit({
  windowMs: 1 * 60 * 1000,
  limit: config.RATE_LIMIT_MAX,
  skip: () => config.NODE_ENV === 'dev' || config.NODE_ENV === 'test',
});
