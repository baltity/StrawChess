const jwt = require('jsonwebtoken');
const { findUserById } = require('../db/store');

const JWT_SECRET = process.env.JWT_SECRET || 'craby-chess-dev-secret-change-in-production-2024';

function generateToken(user) {
  return jwt.sign(
    { id: user.id, username: user.username },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  const token = authHeader.slice(7);
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    const user = findUserById(payload.id);
    if (!user) {
      return res.status(401).json({ error: 'User not found' });
    }
    // strip password
    const { passwordHash, ...safeUser } = user;
    req.user = safeUser;
    next();
  } catch (e) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}

function optionalAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.slice(7);
    try {
      const payload = jwt.verify(token, JWT_SECRET);
      const user = findUserById(payload.id);
      if (user) {
        const { passwordHash, ...safeUser } = user;
        req.user = safeUser;
      }
    } catch (e) {}
  }
  next();
}

module.exports = { generateToken, authMiddleware, optionalAuth, JWT_SECRET };
