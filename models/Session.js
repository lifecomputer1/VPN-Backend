const mongoose = require('mongoose');

const SessionSchema = new mongoose.Schema({
  client: { type: mongoose.Schema.Types.ObjectId, ref: 'VPNClient' },
  server: { type: mongoose.Schema.Types.ObjectId, ref: 'VPNServer' },
  startedAt: { type: Date, default: Date.now },
  endedAt: { type: Date },
  rxBytes: { type: Number, default: 0 },
  txBytes: { type: Number, default: 0 }
});

module.exports = mongoose.model('Session', SessionSchema);
