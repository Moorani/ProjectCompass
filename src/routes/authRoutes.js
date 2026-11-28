const express = require('express');
const { rateLimit } = require('express-rate-limit');
const authService = require('../services/authService');

const router = express.Router();
const limitLogin = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  message: { success: false, error: 'Too many sign-in attempts. Try again later.' },
});

router.post('/login', limitLogin, express.json({ limit: '2kb' }), async (req, res) => {
  res.set('Cache-Control', 'no-store');
  const { email, password } = req.body ?? {};
  if (typeof email !== 'string' || email.length > 254 || !email.trim() ||
      typeof password !== 'string' || !password || Buffer.byteLength(password) > 72) {
    return res.status(400).json({ success: false, error: 'Enter a valid email and password' });
  }

  const result = await authService.login({ email: email.trim().toLowerCase(), password });
  if (!result) {
    return res.status(401).json({ success: false, error: 'Invalid email or password' });
  }
  res.json({ success: true, data: result });
});

module.exports = router;
