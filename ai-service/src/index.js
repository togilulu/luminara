const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '50mb' }));

// Routes
app.use('/api/nlp', require('./routes/nlp'));
app.use('/api/translation', require('./routes/translation'));
app.use('/api/speech', require('./routes/speech'));
app.use('/api/content', require('./routes/content'));
app.use('/api/adaptive', require('./routes/adaptive'));

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'AI Service is running' });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'AI Service Error' });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Luminara AI Service running on port ${PORT}`);
});

module.exports = app;
