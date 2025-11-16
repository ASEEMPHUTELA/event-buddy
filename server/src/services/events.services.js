const { Events, Registrations } = require('../models/index');


const getAllEvents = async ()=>{
  const allEvents = await Events.findAll();
  return allEvents;
};

const getEventById = async (id)=>{
  const event = await Events.findOne({ where: { id } });
  if (!event) return null;
  return event;
};

const createEvent = async (data)=>{
  const { title, date, location, description, createdby } = data;
  const event = await Events.create({ title, date, location, description, createdby });
  return event;
};

const editEvent = async (id, data)=>{
  const { title, date, location, description } = data;
  const event = await Events.update({ title, date, location, description }, { where: { id } });
  return event;
};

const deleteEvent = async (id)=>{
  // deleting all registrations before deleting an event.
  await Registrations.destroy({ where: { event_id: id } });
  const event = await Events.destroy({ where: { id } });
  if (!event) return null;
  return true;
};

module.exports = { getAllEvents, getEventById, createEvent, editEvent, deleteEvent };
