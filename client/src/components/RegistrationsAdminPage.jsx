import React, {useEffect, useState} from 'react';
import {useNavigate} from 'react-router';
import {Table, TableBody, TableCell, TableHead, TableRow, Typography} from '@mui/material';
import {getAllRegistrations} from '../services/admin';

const AllRegistrations = () => {
  const [registrations, setRegistrations] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const loadRegistrations = async () => {
      const res = await getAllRegistrations();
      setRegistrations(res);
    };
    loadRegistrations();
  }, []);


  return (
    <div>
      <Typography variant='h5' sx={{marginY: 2}}>All Registrations</Typography>
      <hr />
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>User Name</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Event</TableCell>
            <TableCell>Date Registered</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {registrations.map((reg) => (
            <TableRow key={reg.id} className='cursor-pointer' onClick={()=>{
              navigate(`/ticket/${reg.id}`);
            }}
            >
              <TableCell>{reg.user.name}</TableCell>
              <TableCell>{reg.user.email}</TableCell>
              <TableCell>{reg.event.title}</TableCell>
              <TableCell>{new Date(reg.createdAt).toLocaleString()}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default AllRegistrations;
