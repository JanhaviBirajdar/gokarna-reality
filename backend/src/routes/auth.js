import express from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { getJwtSecret, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

router.post('/login', async (req, res) => {
  const { email, password } = req.body || {};
  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@gokarnarealty.in').trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'Gokarna@Pune2026';

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  const emailMatches = email.trim().toLowerCase() === adminEmail;
  // Supports either plain password in env or pre-hashed bcrypt password in ADMIN_PASSWORD_HASH
  let passwordMatches = false;
  if (process.env.ADMIN_PASSWORD_HASH) {
    passwordMatches = await bcrypt.compare(password, process.env.ADMIN_PASSWORD_HASH);
  } else {
    passwordMatches = password === adminPassword;
  }

  if (!emailMatches || !passwordMatches) {
    return res.status(401).json({ error: 'Invalid admin credentials.' });
  }

  const token = jwt.sign(
    { email: adminEmail, role: 'admin', name: 'Gokarna Realty Admin' },
    getJwtSecret(),
    { expiresIn: '24h' }
  );

  return res.json({
    token,
    admin: { email: adminEmail, name: 'Gokarna Realty Admin', role: 'admin' },
  });
});

router.get('/me', requireAdmin, (req, res) => {
  res.json({ admin: req.admin });
});

export default router;

