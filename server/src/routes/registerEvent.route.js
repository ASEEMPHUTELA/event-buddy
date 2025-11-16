const express = require("express");
const router = express.Router();

const registerEventController = require("../controllers/registerEvent.controller.js");
const deregisterEventController = require("../controllers/deregisterEvent.controller.js");

// POST: Register for an event
router.post("/", registerEventController);

// DELETE: Deregister from an event
router.delete("/", deregisterEventController);

module.exports = router;
