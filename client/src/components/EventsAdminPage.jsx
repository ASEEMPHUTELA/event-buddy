import React, {useEffect, useState} from 'react';
import {
  Table, TableBody, TableCell, TableHead, TableRow,
  Button, TextField, Dialog, DialogTitle, DialogContent, DialogActions,
  Typography,
} from '@mui/material';
import {
  getAllEvents,
  createEvent,
  updateEvent,
  deleteEvent,
} from '../services/admin';

const AllEvents = () => {
  const [events, setEvents] = useState([]);
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({title: '', date: '', location: '', description: ''});
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    const data = await getAllEvents();
    setEvents(data);
  };

  const handleOpen = (event = null) => {
    if (event) {
      const localDate = new Date(event.date);
      localDate.setMinutes(localDate.getMinutes() - localDate.getTimezoneOffset());

      setFormData({
        ...event,
        date: localDate.toISOString().slice(0, 16),
      });
      setEditId(event.id);
    } else {
      const now = new Date();
      now.setMinutes(now.getMinutes() - now.getTimezoneOffset());

      setFormData({
        title: '',
        date: now.toISOString().slice(0, 16),
        location: '',
        description: '',
      });
      setEditId(null);
    }
    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  const handleChange = (e) => setFormData({...formData, [e.target.name]: e.target.value});

  const handleSubmit = async () => {
    if (editId) {
      await updateEvent(editId, formData);
    } else {
      await createEvent(formData);
    }
    loadEvents();
    handleClose();
  };

  const handleDelete = async (id) => {
    await deleteEvent(id);
    loadEvents();
  };

  return (
    <div>
      <div className="flex justify-between">
        <Typography variant="h5" sx={{marginY: 2}}>All events</Typography>
        <Button variant="contained" onClick={() => handleOpen()} sx={{marginY: 2}}>
          Add Event
        </Button>
      </div>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Title</TableCell>
            <TableCell>Date and Time</TableCell>
            <TableCell>Location</TableCell>
            <TableCell>Description</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {events.map((event) => (
            <TableRow key={event.id}>
              <TableCell>{event.title}</TableCell>
              <TableCell>
                {new Date(event.date).toLocaleString('en-IN', {
                  year: 'numeric',
                  month: '2-digit',
                  day: '2-digit',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </TableCell>
              <TableCell>{event.location}</TableCell>
              <TableCell>{event.description}</TableCell>
              <TableCell>
                <Button onClick={() => handleOpen(event)}>Edit</Button>
                <Button color="error" onClick={() => handleDelete(event.id)}>Delete</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>{editId ? 'Edit Event' : 'Add Event'}</DialogTitle>
        <DialogContent>
          <TextField name="title" label="Title" value={formData.title} onChange={handleChange} fullWidth margin="dense" />
          <TextField name="date" type="datetime-local" label="Date" value={formData.date} onChange={handleChange} fullWidth margin="dense" />
          <TextField name="location" label="Location" value={formData.location} onChange={handleChange} fullWidth margin="dense" />
          <TextField name="description" label="Description" value={formData.description} onChange={handleChange} fullWidth margin="dense" />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSubmit} variant="contained">Save</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default AllEvents;
