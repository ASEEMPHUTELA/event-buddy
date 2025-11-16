const express = require('express');
const router = express.Router();
const ticketController = require('../controllers/ticket.controller.js');
const authMiddleware = require('../middleware/auth.middleware.js');

// Using Authentication middleware as user needs to be logged in for acessing its ticket.
router.use(authMiddleware);
router.get('/:id', ticketController);

module.exports= router;
