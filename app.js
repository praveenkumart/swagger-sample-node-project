import express from 'express';
import fs from 'fs';
import patientRouter from './routes/patientRouter.js';
import swaggerUi from 'swagger-ui-express';
const swaggerDocument = JSON.parse(
  fs.readFileSync(new URL('./swagger-output.json', import.meta.url), 'utf-8')
);
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.send('API is running. Navigate to /api/v1/patients to interact with the API.');
});

// API routes
app.use('/api/v1', patientRouter);

// Swagger docs (must be BEFORE error handler)
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Error handler MUST be last
app.use((error, req, res, next) => {
  console.error(error);

  if (error.message === 'notfound') {
    res.status(404).json({
      error: 'No patient found with the provided ID.',
    });
  } else {
    res.status(500).json({
      error: 'An internal server error occurred.',
    });
  }
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
