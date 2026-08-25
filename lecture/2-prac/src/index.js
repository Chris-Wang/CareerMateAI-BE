require('dotenv').config();
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const express = require('express');
const cors = require('cors');
const v1Router = require('./routes/v1.router');
const logger = require('./utils/logger');
const finalErrorHandler = require('./middleware/error/final.error.middleware');
const connectDB = require('./utils/db');
const PORT = process.env.PORT;

const app = express();

app.use(helmet());
app.use(
  rateLimit({
    windowMs: 1 * 60 * 1000,
    limit: 1,
    skip: () => process.env.NODE_ENV === 'dev',
  }),
);
app.use(
  morgan(process.env.NODE_ENV !== 'dev' ? 'combined' : 'dev', {
    stream: { write: (msg) => logger.info(msg.trim()) },
  }),
);
app.use(cors());
app.use(express.json());

app.use('/v1', v1Router);

app.use(finalErrorHandler);

connectDB().then(() => {
  app.listen(PORT, () => {
    logger.info(`server listening on port ${PORT}`);
  });
});
