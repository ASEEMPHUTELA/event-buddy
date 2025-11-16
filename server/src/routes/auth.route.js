const express = require('express');
const router = express.Router();
const { registerController, loginController } = require('../controllers/auth.controller.js');
const authenticate = require('../middleware/auth.middleware.js');

router.post('/register', registerController);
router.post('/login', loginController);
router.get('/check', authenticate, (req, res) => {
  res.json({ loggedIn: true });
});
router.post('/logout', (req, res) => {
  res.clearCookie('token', {
    httpOnly: true,
    secure: false,
    sameSite: 'Strict',
  });
  res.json({ message: 'Logged out successfully' });
});


module.exports = router;
