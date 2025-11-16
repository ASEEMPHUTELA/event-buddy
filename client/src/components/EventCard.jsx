import React from 'react';
import {useNavigate} from 'react-router';

const EventCard = ({event}) => {
  const navigate = useNavigate();
  const handleClick = () =>{
    navigate(`/events/${event.id}`);
  };
  return (
    <div
      key={event.id}
      onClick={handleClick}
      className="bg-[#efefef] rounded-xl shadow cursor-pointer hover:shadow-lg transition p-4"
    >
      <img
        src='../../public/image.png'
        alt={event.title}
        className="rounded-lg mb-4"
      />
      <h2 className="text-lg font-semibold">{event.title}</h2>
      <p className="text-gray-500 text-sm mb-4">{event.description}</p>
      <button className="bg-blue-500 hover:bg-blue-400 text-white px-4 py-2 rounded-lg">
        Register
      </button>
    </div>
  );
};

export default EventCard;
