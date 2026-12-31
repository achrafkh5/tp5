/**
 * @file backend/middleware/auth.js
 * @description Express middleware verifying JWT Bearer tokens for protected routes.
 */

const jwt = require('jsonwebtoken');

function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Authorization token required.' });
  }

  const token = header.slice(7).trim();
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'loadout_ensta_wamd_secret_2026');
    req.user = decoded;
    return next();
  } catch {
    return res.status(401).json({ message: 'Invalid or expired token.' });
  }
}

module.exports = { requireAuth };
