// Vercel Serverless Function entry point.
// Every request is rewritten to this file by vercel.json.
const app = require('../src/app');
const connectDB = require('../src/utils/db');
const logger = require('../src/utils/logger');

// Reused across invocations that hit the same warm instance,
// so we only pay for the handshake on a cold start.
let dbReady = null;

module.exports = async (req, res) => {
  if (!dbReady) {
    dbReady = connectDB();
  }

  try {
    await dbReady;
  } catch (err) {
    // Let the next invocation retry instead of caching a failed connection.
    dbReady = null;
    logger.error('DB connection failed', { err });
    res.statusCode = 503;
    res.setHeader('Content-Type', 'application/json');
    return res.end(JSON.stringify({ message: 'Service unavailable' }));
  }

  return app(req, res);
};
