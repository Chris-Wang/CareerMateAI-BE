const path = require('path');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.1.0',
    info: {
      title: 'CareerMate API',
      version: '1.0.0',
      description: 'description',
    },
  },
  // Absolute path: on serverless the cwd is not the project root.
  apis: [path.join(__dirname, 'swagger.yml')],
};

// yaml

const setupSwagger = (app) => {
  const spec = swaggerJsdoc(options);
  app.get('/api-docs.json', (req, res) => res.json(spec));
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(spec));
};

module.exports = setupSwagger;
