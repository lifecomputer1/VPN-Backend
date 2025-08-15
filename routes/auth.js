const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Register
router.post('/register',
  body('email').isEmail(),
  body('password').isLength({min:6}),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({errors: errors.array()});
    const { email, password } = req.body;
    try {
      if (await User.findOne({email})) return res.status(400).json({error: 'Email already exists'});
      const passwordHash = await User.hashPassword(password);
      const user = await User.create({email, passwordHash});
      return res.status(201).json({id: user._id, email: user.email});
    } catch (err) {
      console.error(err);
      return res.status(500).json({error: 'Server error'});
    }
  }
);

// Login
router.post('/login',
  body('email').isEmail(),
  body('password').exists(),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({errors: errors.array()});
    const { email, password } = req.body;
    try {
      const user = await User.findOne({email});
      if (!user) return res.status(401).json({error: 'Invalid credentials'});
      const ok = await user.verifyPassword(password);
      if (!ok) return res.status(401).json({error: 'Invalid credentials'});
      const payload = { sub: user._id, role: user.role };
      const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '1d' });
      return res.json({ token });
    } catch (err) {
      console.error(err);
      return res.status(500).json({error: 'Server error'});
    }
  }
);

module.exports = router;
