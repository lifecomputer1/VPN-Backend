const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();
const User = require('../models/User');

(async ()=>{
  await mongoose.connect(process.env.MONGO_URI);
  const email = process.env.ADMIN_INIT_EMAIL;
  const password = process.env.ADMIN_INIT_PASSWORD;
  if (!email || !password) return console.error('Set ADMIN_INIT_EMAIL & ADMIN_INIT_PASSWORD in .env');
  if (await User.findOne({email})) return console.log('Admin exists');
  const passwordHash = await User.hashPassword(password);
  await User.create({ email, passwordHash, role: 'admin' });
  console.log('Admin created');
  process.exit(0);
})();
