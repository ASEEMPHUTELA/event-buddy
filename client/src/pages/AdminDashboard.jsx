import React, {useState} from 'react';
import {Button, Box, Typography} from '@mui/material';
import EventsAdminPage from '../components/EventsAdminPage';
import RegistrationsAdminPage from '../components/RegistrationsAdminPage';

const AdminDashboard = () => {
  const [view, setView] = useState('events');

  return (
    <Box sx={{padding: '20px', marginTop: '100px'}}>
      <div className='flex justify-between items-center'>
        <Typography variant='h3'>Admin Dashboard</Typography>
        <Box sx={{display: 'flex', gap: 2, justifyContent: 'center'}}>
          <Button
            variant={view === 'events' ? 'contained' : 'outlined'}
            onClick={() => setView('events')}
          >
          All Events
          </Button>
          <Button
            variant={view === 'registrations' ? 'contained' : 'outlined'}
            onClick={() => setView('registrations')}
          >
          All Registrations
          </Button>
        </Box>
      </div>

      {/* Render Based on Selection */}
      {view === 'events' && <EventsAdminPage />}
      {view === 'registrations' && <RegistrationsAdminPage />}
    </Box>
  );
};

export default AdminDashboard;
