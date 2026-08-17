const express = require('express');
const cors = require('cors');
const waitTimeRoutes = require('./routes/waitTimeRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Allow the React frontend's origin to call this API.
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || '*',
  })
);

app.use(express.json());

// Simple health check, useful for deployment/monitoring.
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use('/api/wait-time', waitTimeRoutes);

// 404 fallback for unknown routes.
app.use((req, res) => {
  res.status(404).json({ error: 'Not found.' });
});

// Must be registered last: catches errors passed via next(err).
app.use(errorHandler);

module.exports = app;
