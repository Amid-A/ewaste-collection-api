const express = require('express');
require('dotenv').config();

const agentRoutes = require('./routes/agentRoutes');
const deviceRoutes = require('./routes/deviceRoutes');
const collectionRoutes = require('./routes/collectionRoutes');

const app = express();

// Body Parser Middleware
app.use(express.json());

// Routes Setup
app.use('/agents', agentRoutes);
app.use('/devices', deviceRoutes);
app.use('/collections', collectionRoutes);

// Health Check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'UP', timestamp: new Date() });
});

// 404 Fallback Route
app.use((req, res) => {
  res.status(404).json({ success: false, error: 'Endpoint not found' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 E-Waste Tracking Server running on port ${PORT}`);
});