const getAllRegistrations = require('../services/admin.services');

const adminController = async (req, res, next)=>{
  try {
    const registrations = await getAllRegistrations();
    res.send(registrations);
  } catch (err) {
    next(err);
  }
};

module.exports = adminController;
