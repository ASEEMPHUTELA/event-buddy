import axiosInstance from './axiosInstance';

export const getAllEvents = async () => {
  const res = await axiosInstance.get('/events', {withCredentials: true});
  const data = res.data.sort((a, b)=>a.id-b.id);
  return data;
};

export const createEvent = async (eventData) => {
  const res = await axiosInstance.post('/events', {...eventData, createdBy: 'admin'}, {withCredentials: true});
  return res.data;
};

export const updateEvent = async (id, eventData) => {
  const res = await axiosInstance.put(`/events/${id}`, eventData, {withCredentials: true});
  return res.data;
};

export const deleteEvent = async (id) => {
  const res = await axiosInstance.delete(`/events/${id}`, {withCredentials: true});
  return res.data;
};

export const getAllRegistrations = async () =>{
  const res = await axiosInstance.get('/admin/registrations', {withCredentials: true});
  return res.data;
};
