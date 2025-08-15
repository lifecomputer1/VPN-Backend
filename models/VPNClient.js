const mongoose = require('mongoose');

const VPNClientSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String },
  publicKey: { type: String },
  privateKeyEncrypted: { type: String },
  ipAddress: { type: String },
  allowedIps: { type: [String], default: ['0.0.0.0/0'] },
  server: { type: mongoose.Schema.Types.ObjectId, ref: 'VPNServer' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('VPNClient', VPNClientSchema);
