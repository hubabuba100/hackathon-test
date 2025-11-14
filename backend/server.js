const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Track visit count
let visitCount = 0;

// Middleware
app.use(cors());
app.use(express.json());

// Trust proxy - important for reverse proxy support
app.set('trust proxy', true);

// API endpoint to get visit count
app.get('/api/visit', (req, res) => {
  visitCount++;
  console.log(`Visit count: ${visitCount}`);
  
  res.json({
    message: 'Welcome to the visit counter app!',
    visitCount: visitCount,
    timestamp: new Date().toISOString()
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
  console.log(`API available at http://localhost:${PORT}/api/visit`);
});
