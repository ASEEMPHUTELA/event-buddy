const { getAllEvents, getEventById, createEvent, editEvent, deleteEvent } = require('../services/events.services');


const getAllEventsController = async (req, res, next) =>{
  try {
    const events = await getAllEvents();
    if (!events) {
      // creating a new error
      const err = new Error('Error fetching data');
      err.statusCode = 404;
      throw err;
    }
    res.send(events);
  } catch (err) {
    next(err);
  }
};

const getEventByIdController = async (req, res, next) =>{
  try {
    const { id } = req.params;
    const event = await getEventById(id);
    if (!event) {
      const err = new Error('Error fetching data');
      err.statusCode = 404;
      throw err;
    }
    res.send(event);
  } catch (err) {
    next(err);
  }
};

const createEventController = async (req, res, next)=>{
  try {
    const event = await createEvent(req.body);

    if (!event) {
      const err = new Error('Error creating event');
      err.statusCode = 404;
      throw err;
    }

    res.send(event);
  } catch (err) {
    next(err);
  }
};

const editEventController = async (req, res, next)=>{
  try {
    const { id } = req.params;
    const event = await editEvent(id, req.body);

    if (!event) {
      const err = new Error('Error editing event');
      err.statusCode = 404;
      throw err;
    }

    res.send({ msg: 'Event Updated Successfully' });
  } catch (err) {
    next(err);
  }
};

const deleteEventController = async (req, res, next)=>{
  try {
    const { id } = req.params;
    const event = await deleteEvent(id);

    if (!event) {
      const err = new Error('Error deleting event');
      err.statusCode = 401;
      throw err;
    }
    res.send({ msg: 'Event Deleted Successfully' });
  } catch (err) {
    next(err);
  }
};


module.exports = {
  getAllEventsController,
  getEventByIdController,
  createEventController,
  editEventController,
  deleteEventController };
