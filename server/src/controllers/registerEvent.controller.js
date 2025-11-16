const registerEvent = require("../services/registerEvent.services");
const qrCode = require("qrcode");
const { Registrations } = require("../models");

const registerEventController = async (req, res, next) => {
  try {
    const { userId, eventId } = req.body;

    // Check for duplicates using correct DB keys
    const existing = await Registrations.findOne({
      where: { user_id: userId, event_id: eventId },
    });
    if (existing) {
      return res
        .status(400)
        .json({ error: "Already registered for this event." });
    }

    const qrData = JSON.stringify({ userId, eventId });
    const qrCodePng = await qrCode.toDataURL(qrData);

    // Use snake_case keys!
    const ticket = await registerEvent({
      user_id: userId,
      event_id: eventId,
      qrCodePng,
    });

    if (!ticket || !ticket.id) {
      const err = new Error("Error registering event");
      err.statusCode = 404;
      throw err;
    }
    // ONLY send the id to the frontend, not the full ticket!
    return res.json({ id: ticket.id });
  } catch (err) {
    next(err);
  }
};

module.exports = registerEventController;
