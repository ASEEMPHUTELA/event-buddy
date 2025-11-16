const { Registrations, Users } = require('../models/index');

const getTicketById = async (id, userId)=>{
  const user = await Users.findOne({ where: { id: userId } });

  // checking if user is admin as admin can see any ticket.
  if (user.role === 'admin') {
    return await Registrations.findOne({ where: { id } });
  }

  const ticket = await Registrations.findOne({ where: { id, user_id: userId } });
  return ticket;
};

module.exports = getTicketById;
