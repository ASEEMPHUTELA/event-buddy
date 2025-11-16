const express = require('express');
const router = express.Router();
const { getAllEventsController,
  getEventByIdController,
  createEventController,
  editEventController,
  deleteEventController } = require('../controllers/events.controller');
const isAdmin = require('../middleware/isAdmin.middleware');


router.get('/', getAllEventsController);
router.get('/:id', getEventByIdController);

// Using Admin Authentication middleware as below routes can be used by admin only
router.use(isAdmin);

router.post('/', createEventController);
router.put('/:id', editEventController);
router.delete('/:id', deleteEventController);

module.exports = router;
