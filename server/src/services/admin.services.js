const { Registrations, Users, Events } = require('../models/index');

const getAllRegistrations = async ()=>{
  const allRegistrations = await Registrations.findAll({ include: [
    {
      model: Users,
      attributes: ['name', 'email'],
    },
    {
      model: Events,
      attributes: ['title'],
    },
  ] });
  return allRegistrations;
};

module.exports = getAllRegistrations;
