import {useEffect, useState} from 'react';
import {useParams} from 'react-router-dom';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import {
  Box,
  Typography,
  CircularProgress,
  Card,
  CardContent,
  Button,
} from '@mui/material';
import {getEventById} from '../services/events';
import {getTicket} from '../services/events';

const TicketPage = () => {
  const {id} = useParams();
  const [event, setEvent] = useState(null);
  const [ticketUrl, setTicketUrl] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const ticketRes = await getTicket(id);
        const eventRes = await getEventById(ticketRes.data.event_id);
        setEvent(eventRes);
        setTicketUrl(ticketRes.data.qr_code);
      } catch (error) {
        console.error('Error loading ticket details:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [id]);

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" height="100vh">
        <CircularProgress />
      </Box>
    );
  }

  if (!event) {
    return (
      <Box textAlign="center" mt={10}>
        <Typography variant="h5" color="error">Event not found</Typography>
      </Box>
    );
  }

  return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh" bgcolor="#f5f5f5" p={3}>
      <Card sx={{maxWidth: 600, width: '100%', borderRadius: 4, boxShadow: 3}}>
        <CardContent>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            {event.title}
          </Typography>

          <Box display="flex" alignItems="center" gap={1} mb={1}>
            <LocationOnIcon color="action" />
            <Typography variant="body1" color="text.secondary">
              {event.location}
            </Typography>
          </Box>

          <Box display="flex" alignItems="center" gap={1} mb={1}>
            <AccessTimeIcon color="action" />
            <Typography variant="body2" color="text.secondary">
              {new Date(
                  new Date(event.date).getTime() - (5 * 60 + 30) * 60 * 1000,
              ).toLocaleString('en-IN', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </Typography>
          </Box>

          <Box display="flex" alignItems="center" gap={1} mt={3} mb={2}>
            <ConfirmationNumberIcon color="action" />
            <Typography variant="h6">
              Ticket ID: {id}
            </Typography>
          </Box>

          {ticketUrl ? (
              <Box mt={2} display="flex" justifyContent="center">
                <img
                  src={ticketUrl}
                  alt="Ticket"
                  style={{
                    width: '100%',
                    maxWidth: '400px',
                    borderRadius: '12px',
                    border: '1px solid #ccc',
                  }}
                />
              </Box>
          ) : (
              <Typography color="text.secondary" mt={2}>
                  Ticket not available.
              </Typography>
          )}

          <Box mt={3} textAlign="center">
            <Button
              variant="contained"
              color="primary"
              href={ticketUrl}
              download
              sx={{textTransform: 'none'}}
            >
            Download Ticket
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default TicketPage;
