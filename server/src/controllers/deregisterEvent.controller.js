const { Registrations } = require("../models");

const deregisterEventController = async (req, res, next) => {
  try {
    const { userId, eventId } = req.body;
    const result = await Registrations.destroy({
      where: { user_id: userId, event_id: eventId },
    });
    if (result === 0) {
      return res.status(404).json({ error: "Registration not found" });
    }
    return res.status(200).json({ message: "Deregistered successfully" });
  } catch (err) {
    next(err);
  }
};

module.exports = deregisterEventController;
