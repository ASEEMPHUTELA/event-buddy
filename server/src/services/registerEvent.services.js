const { Registrations } = require("../models/index");

async function registerEvent(data) {
  // Use snake_case for the keys!
  const { user_id, event_id, qrCodePng } = data;
  const ticket = await Registrations.create({
    user_id,
    event_id,
    qr_code: qrCodePng,
  });
  return ticket; // ticket.id should be a real number on success
}

module.exports = registerEvent;
