const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const VPNServer = require('../models/VPNServer');
const VPNClient = require('../models/VPNClient');
const Session = require('../models/Session');
const wgService = require('../services/wgService');

// Protected: list available servers
router.get('/servers', auth, async (req, res) => {
  const servers = await VPNServer.find();
  res.json(servers);
});

// Admin: create a server entry (doesn't apply configs automatically)
router.post('/servers', auth, async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({error: 'Forbidden'});
  const server = await VPNServer.create(req.body);
  res.status(201).json(server);
});

// Create a client (generate keys + client config) and link to server
router.post('/clients', auth, async (req, res) => {
  const { name, serverId } = req.body;
  const server = await VPNServer.findById(serverId);
  if (!server) return res.status(400).json({error: 'Server not found'});

  // Generate client keys (pure JS) and config
  const {privateKey, publicKey} = wgService.generateKeypair();
  const clientData = {
    user: req.user._id,
    name: name || `client-${Date.now()}`,
    publicKey,
    privateKeyEncrypted: wgService.encryptPrivateKey(privateKey),
    server: server._id
  };
  const client = await VPNClient.create(clientData);

  const clientConfig = wgService.buildClientConfig({
    privateKey,
    serverPublicKey: server.publicKey,
    serverHost: server.host,
    serverPort: server.port,
    allowedIps: clientData.allowedIps || ['0.0.0.0/0']
  });

  // In production you may call an orchestration service to add peer to server.
  res.status(201).json({client, config: clientConfig});
});

// List client configs for user
router.get('/clients', auth, async (req, res) => {
  const clients = await VPNClient.find({ user: req.user._id }).populate('server');
  res.json(clients);
});

// Endpoint to record session stats (would normally be called by monitoring agent)
router.post('/sessions', auth, async (req, res) => {
  const { clientId, serverId, rxBytes, txBytes, endedAt } = req.body;
  const session = await Session.create({ client: clientId, server: serverId, rxBytes, txBytes, endedAt });
  res.status(201).json(session);
});

module.exports = router;
