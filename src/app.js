const helmet = require('helmet');
const express = require('express');
const cors = require('cors');
const morgan = require('./middleware/global/morgan');
const rateLimit = require('./middleware/global/rateLimit');
const setupSwagger = require('./utils/swagger');
const errorHandler = require('./middleware/error/error.middleware');
const v1Router = require('./routes');

const app = express();
// Vercel sits in front of the function as a proxy: trust exactly one hop so
// req.ip / rate limiting see the real client IP from X-Forwarded-For.
app.set('trust proxy', 1);

app.use(helmet());

app.get('/health', (req, res) => res.json({ status: 'ok' }));
// ALB

app.use(rateLimit);
app.use(morgan);
app.use(cors());
app.use(express.json());

setupSwagger(app);

app.use('/v1', v1Router);

app.use(errorHandler);

module.exports = app;
