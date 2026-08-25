process.env.MONGODB_URI = 'mongodb://placeholder';
process.env.JWT_SECRET = 'XXX';
process.env.S3_BUCKET = 'XXX';
process.env.CLOUDFRONT_DOMAIN = 'XXX';

const { MongoMemoryServer } = require('mongodb-memory-server');
const mongoose = require('mongoose');

// integration test
let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  await mongoose.connect(mongoServer.getUri());
});

afterEach(async () => {
  // deleteMany
  const collections = mongoose.connections.collections;
  for (const key in collections) {
    await collections[key].deleteMany({});
  }
});

afterAll(async () => {
  await mongoose.connection.close();
  if (mongoServer) {
    await mongoServer.stop();
  }
});
