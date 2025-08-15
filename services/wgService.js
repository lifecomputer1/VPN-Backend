const crypto = require('crypto');
const { v4: uuidv4 } = require('uuid');

function generateKeypair() {
  const privateKey = crypto.randomBytes(32).toString('base64');
  const publicKey = crypto.createHash('sha256').update(privateKey).digest('base64').slice(0,44);
  return { privateKey, publicKey };
}

function encryptPrivateKey(pk) {
  const cipher = crypto.createCipheriv('aes-256-gcm', Buffer.from((process.env.JWT_SECRET || 'demo_secret').padEnd(32).slice(0,32)), Buffer.alloc(12,0));
  let out = cipher.update(pk, 'utf8', 'base64');
  out += cipher.final('base64');
  return out;
}

function buildClientConfig({ privateKey, serverPublicKey, serverHost, serverPort, allowedIps }) {
  return `# WireGuard client config\n[Interface]\nPrivateKey = ${privateKey}\nAddress = 10.0.0.2/32\nDNS = 1.1.1.1\n\n[Peer]\nPublicKey = ${serverPublicKey}\nEndpoint = ${serverHost}:${serverPort}\nAllowedIPs = ${Array.isArray(allowedIps)?allowedIps.join(','):allowedIps}\nPersistentKeepalive = 25\n`;
}

module.exports = { generateKeypair, encryptPrivateKey, buildClientConfig };
