const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');

// Create initial admin - for demo only; in production seed securely
router.post('/create-initial-admin', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({error: 'email & password required'});
  if (await User.findOne({email})) return res.status(400).json({error: 'Already exists'});
  const passwordHash = await User.hashPassword(password);
  const admin = await User.create({ email, passwordHash, role: 'admin' });
  res.json({ id: admin._id, email: admin.email });
});

// Protected admin-only: list users
router.get('/users', auth, async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({error: 'Forbidden'});
  const users = await User.find().select('-passwordHash');
  res.json(users);
});

module.exports = router;
