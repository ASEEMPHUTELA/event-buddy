import axiosInstance from './axiosInstance';


const getAllEvents = async () => {
  const res = await axiosInstance.get('/events', {withCredentials: true});
  const data = res.data.sort((a, b)=>a.id-b.id);
  return data;
};

const getEventById = async (id)=>{
  const res = await axiosInstance.get(`/events/${id}`);
  return res.data;
};

const registerEvent = async (id) =>{
  const res = await axiosInstance.post('/register', {eventId: id}, {
    withCredentials: true,
  });
  return res;
};

const getTicket = async (id)=>{
  const res = await axiosInstance.get(`/ticket/${id}`, {
    withCredentials: true,
  });
  return res;
};

export {getAllEvents, registerEvent, getEventById, getTicket};
