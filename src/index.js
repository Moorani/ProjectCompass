const express = require('express');
const cors = require('cors');
require('dotenv').config({ quiet: true });

if (!/^[0-9a-f]{64}$/i.test(process.env.JWT_SECRET ?? '')) {
  throw new Error('Set JWT_SECRET to a random 32-byte hexadecimal value');
}

const projectRoutes = require('./routes/projectRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const authRoutes = require('./routes/authRoutes');

const app = express();
const proxyHops = Number(process.env.TRUST_PROXY_HOPS ?? 0);
if (!Number.isSafeInteger(proxyHops) || proxyHops < 0) {
  throw new Error('TRUST_PROXY_HOPS must be a non-negative integer');
}

app.set('trust proxy', proxyHops);
app.disable('x-powered-by');
app.use((req, res, next) => {
  res.set('X-Content-Type-Options', 'nosniff');
  next();
});
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));

app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/categories', categoryRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'ProjectCompass API is running' });
});

app.use((req, res) => {
  res.status(404).json({ success: false, error: 'Route not found' });
});

app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }
  if (error.status === 400) {
    return res.status(400).json({ success: false, error: 'Invalid request body' });
  }
  if (error.status === 413) {
    return res.status(413).json({ success: false, error: 'Request body too large' });
  }
  if (error.status === 415) {
    return res.status(415).json({ success: false, error: 'Unsupported request body encoding' });
  }
  if (error.code === 'P2025') {
    return res.status(404).json({ success: false, error: 'Record not found' });
  }
  if (error.code === 'P2002' || error.code === 'P2003') {
    return res.status(409).json({ success: false, error: 'Request conflicts with existing catalog data' });
  }
  console.error('API request failed', error.name, error.code);
  res.status(500).json({ success: false, error: 'Internal server error' });
});

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
}

module.exports = app;
