import swaggerAutogen from 'swagger-autogen';

const swaggerAutogenInstance = swaggerAutogen();

const doc = {
  info: {
    title: 'API Documentation',
    description: 'Automatically generated API documentation',
    version: '1.0.0',
  },
  host: 'localhost:3000', // change if deployed
  basePath: '/api/v1/',
  schemes: ['http'], // use https if needed
};

const outputFile = './swagger-output.json';
const endpointsFiles = ['./routes/patientRouter.js']; // your main route file

swaggerAutogenInstance(outputFile, endpointsFiles, doc);
