const mongoose = require('mongoose');

const VPNServerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  host: { type: String, required: true },
  port: { type: Number, default: 51820 },
  publicKey: { type: String },
  allowedIps: { type: [String], default: ['0.0.0.0/0'] },
  createdAt: { type: Date, default: Date.now },
  meta: { type: mongoose.Schema.Types.Mixed }
});

module.exports = mongoose.model('VPNServer', VPNServerSchema);
