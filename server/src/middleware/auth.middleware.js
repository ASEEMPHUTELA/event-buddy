const jwt = require('jsonwebtoken');
const config = require('../../config/config');

// Authentication middleware for verifying log in
const authenticate = (req, res, next) => {
  const token = req.cookies.token;
  if (!token) return res.status(400).json({ message: 'Token missing' });

  try {
    const decoded = jwt.verify(token, config.JWT_SECRET);
    req.userId = decoded.user_id;
    next();
  } catch {
    res.status(401).json({ message: 'Invalid token' });
  }
};

module.exports = authenticate;
