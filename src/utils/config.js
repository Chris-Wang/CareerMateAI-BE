require('dotenv').config();

const requiredConfigs = {
  MONGODB_URI: process.env.MONGODB_URI,
  JWT_SECRET: process.env.JWT_SECRET,
  S3_BUCKET: process.env.S3_BUCKET,
  CLOUDFRONT_DOMAIN: process.env.CLOUDFRONT_DOMAIN,
};

const optionalConfigs = {
  PORT: process.env.PORT || 3000,
  NODE_ENV: process.env.NODE_ENV || 'dev',
  LOG_LEVEL: process.env.LOG_LEVEL || 'info',
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '7d',
  AWS_REGION: process.env.AWS_REGION || 'ap-southeast-2',
  RATE_LIMIT_MAX: Number(process.env.RATE_LIMIT_MAX) || 100,
  // Lambda-based hosts may reserve the standard AWS_* names, so allow an
  // APP_-prefixed pair as well. Left undefined => the SDK's default chain.
  APP_AWS_ACCESS_KEY_ID: process.env.APP_AWS_ACCESS_KEY_ID,
  APP_AWS_SECRET_ACCESS_KEY: process.env.APP_AWS_SECRET_ACCESS_KEY,
};

for (const key in requiredConfigs) {
  if (requiredConfigs[key] == null) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
}

module.exports = {
  ...optionalConfigs,
  ...requiredConfigs,
};
