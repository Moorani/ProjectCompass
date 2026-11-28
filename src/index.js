const express = require('express');
const cors = require('cors');
require('dotenv').config();

const projectRoutes = require('./routes/projectRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const authRoutes = require('./routes/authRoutes');
const { protect } = require('./middleware/authMiddleware');
const { ensureAdmin } = require('./services/authService');

// The old example secret was published in the README, so it must never be
// used: anyone could forge admin tokens with it.
const LEAKED_SECRETS = ['projectcompass_secret_key_2024'];
if (!process.env.JWT_SECRET || LEAKED_SECRETS.includes(process.env.JWT_SECRET)) {
  console.error('Set JWT_SECRET to a new random value (at least 32 characters).');
  process.exit(1);
}

const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/categories', categoryRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'ProjectCompass API is running' });
});

app.use((req, res) => {
  res.status(404).json({ success: false, error: 'Route not found' });
});

const PORT = process.env.PORT || 3000;
ensureAdmin()
  .catch((error) => console.error('Could not set the admin account:', error.message))
  .finally(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  });