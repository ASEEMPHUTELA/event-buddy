const Users = require("./users");
const Events = require("./events");
const Registrations = require("./registrations");

// Define associations
Users.hasMany(Registrations, { foreignKey: "user_id", onDelete: "CASCADE" });
Events.hasMany(Registrations, { foreignKey: "event_id", onDelete: "CASCADE" });

Registrations.belongsTo(Users, { foreignKey: "user_id", onDelete: "CASCADE" });
Registrations.belongsTo(Events, {
  foreignKey: "event_id",
  onDelete: "CASCADE",
});

// Export with exact names used elsewhere in your code!
module.exports = {
  Users,
  Events,
  Registrations, // <-- this must match what you import in controller (`const { Registrations } = require("../models")`)
};


