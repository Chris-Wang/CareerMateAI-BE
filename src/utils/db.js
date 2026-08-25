const mongoose = require('mongoose');
const logger = require('./logger');
const config = require('./config');

const connectDB = async () => {
  // Already connected (warm serverless instance), reuse it.
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  await mongoose.connect(config.MONGODB_URI, {
    // Keep the pool small: each serverless instance opens its own.
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 8000,
  });
  logger.info('DB connected');
  return mongoose.connection;
};

module.exports = connectDB;
