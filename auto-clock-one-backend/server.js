require('dotenv').config();
const express = require('express');
const app = express();
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const shiftRoutes = require('./routes/shiftRoutes');
const ocrRoutes = require('./routes/ocrRoutes');
const repairRoutes = require('./routes/repairRoutes');
const paycomRoutes = require('./routes/paycomRoutes');
const { errorHandler } = require('./middleware/errorHandler');

app.use(express.json());

// Health
app.get('/health', (req, res) => res.json({ status: 'ok' }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/shifts', shiftRoutes);
app.use('/api/ocr', ocrRoutes);
app.use('/api/repairs', repairRoutes);
app.use('/api/paycom', paycomRoutes);

// Error handler
app.use(errorHandler);

if (require.main === module) {
  // Connect DB only when running server directly (prevents DB connect during tests)
  connectDB();
  const PORT = process.env.PORT || 4000;
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;
