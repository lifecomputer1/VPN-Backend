# Express + Mongoose VPN Backend (Starter)

Overview
--------
This repository contains a RESTful backend built with Express.js and Mongoose to manage VPN infrastructure: users, server entries, client configs, and session logging.

Security / Caution
------------------
- This project includes placeholders for system-level VPN operations (e.g., creating WireGuard keys, applying configs). Those operations require root privileges and careful sandboxing. Do NOT run such scripts as an untrusted user.
- Use HTTPS, rotate JWT secrets, store secrets in a secure secrets manager, and enable audit logging in production.

Running locally (development)
-----------------------------
1. Copy `.env.example` to `.env` and edit values.
2. `npm install`
3. `npm run dev`
4. Seed initial admin: `node src/init/seedAdmin.js`

What's included
---------------
- Express app with structured routes/controllers
- Mongoose models: User, VPNServer, VPNClient, Session
- JWT authentication middleware
- WireGuard config builder (pure-JS demo)
- Basic pagination and validation
