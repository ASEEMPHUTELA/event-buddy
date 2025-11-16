import React, {useEffect, useState} from 'react';
import {useNavigate} from 'react-router';
import {Typography} from '@mui/material';
import EventCard from '../components/EventCard';
import {getAllEvents} from '../services/admin';

const EventsPage = () => {
  const [events, setEvents] = useState([]);
  const navigate = useNavigate();


  useEffect(()=>{
    const fetchdata = async ()=>{
      try {
        const data = await getAllEvents();
        setEvents(data);
        if (!data) {
          navigate('/NotFound');
        }
      } catch {
        return (
          <Typography>Unable to find Events</Typography>
        );
      }
    };
    fetchdata();
  }, [navigate]);
  return (
    <>
      <Typography variant='h3' sx={{mt: 12, paddingLeft: 5}}>Events</Typography>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 p-10">
        {events.map((event, idx) => (
          <EventCard key={idx} event={event}/>
        ))}
      </div>
    </>
  );
};

export default EventsPage;
