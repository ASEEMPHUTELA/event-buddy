import {useEffect, useState} from 'react';
import {useNavigate} from 'react-router';
import {Button, Typography} from '@mui/material';
import EventCard from '../components/EventCard';
import {getAllEvents} from '../services/events';

const Homepage = () => {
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
      } catch (err) {
        console.error(err);
      }
    };
    fetchdata();
  }, [navigate]);

  return (
    <div className="mt-20 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl font-bold mb-4">
            Discover and Register for Events
          </h1>
          <Typography gutterBottom className="text-gray-600 mb-6">
            Explore exciting events and secure your spot today.
          </Typography>
          <Button variant="contained" onClick={()=>{
            navigate('/events');
          }} sx={{marginTop: 4}}
          >
            Featured Events
          </Button>
        </div>

        <div>
          <img
            src="https://res.cloudinary.com/dm3ctxljb/image/upload/v1753764679/meeting_jmoqc6.png"
            alt="Featured Event"
            className="rounded-xl shadow-lg float-right"
          />
        </div>
      </div>

      <div className="my-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {events.slice(0, 6).map((event, idx) => (
          <EventCard key={idx} event={event}/>
        ))}
      </div>
    </div>
  );
};

export default Homepage;
