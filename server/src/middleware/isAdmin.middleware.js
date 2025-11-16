const jwt = require('jsonwebtoken');
const config = require('../../config/config');

// Middleware to check if user is admin
const isAdmin = (req, res, next) => {
  const token = req.cookies.token;
  if (!token) return res.status(400).json({ message: 'Token missing' });
  try {
    const decoded = jwt.verify(token, config.JWT_SECRET);
    req.userId = decoded.user_id;
    if (decoded.user_role !== 'admin') return res.status(403).json({ message: 'Unauthorized' });
    next();
  } catch {
    res.status(401).json({ message: 'Invalid token' });
  }
};

module.exports = isAdmin;
