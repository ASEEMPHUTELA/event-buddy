const getTicketById = require('../services/ticket.services');

const ticketController = async (req, res, next)=>{
  try {
    const { id } = req.params;
    const ticket = await getTicketById(id, req.userId);

    if (!ticket) {
      const err = new Error('Ticket not found');
      err.statusCode = 404;
      throw err;
    }

    return res.send(ticket);
  } catch (err) {
    next(err);
  }
};
module.exports = ticketController;
