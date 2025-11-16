const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin.controller');
const isAdminMiddleware = require('../middleware/isAdmin.middleware');

// Using Admin Authentication middleware as all registrations can only be seen by admin
router.use(isAdminMiddleware);
router.get('/registrations', adminController);

module.exports = router;
