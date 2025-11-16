import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import LocationPinIcon from "@mui/icons-material/LocationPin";
import {
  Container,
  Grid,
  Box,
  Typography,
  Button,
  CardMedia,
  Snackbar,
  Stack,
} from "@mui/material";
import { getEventById } from "../services/events";

const EventDetailPage = () => {
  const [event, setEvent] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [openLogin, setOpenLogin] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);

  const { id } = useParams();
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");

  // SAFEGUARD: Only continue if id is a real (positive) integer!
  const validId = !isNaN(Number(id)) && Number(id) > 0;

  useEffect(() => {
    async function dataFetcher() {
      if (!validId) {
        setEvent(null);
        setIsLoading(false);
        return;
      }
      try {
        const tempEvent = await getEventById(id);
        setEvent(tempEvent);
      } catch {
        setEvent(null);
      } finally {
        setIsLoading(false);
      }
    }
    dataFetcher();
  }, [id, validId]);

  useEffect(() => {
    async function checkIfRegistered() {
      if (!userId || !validId) {
        setIsRegistered(false);
        return;
      }
      try {
        const resp = await fetch(
          `/api/registrations?userId=${userId}&eventId=${id}`
        );
        const result = await resp.json();
        setIsRegistered(result.exists);
      } catch (e) {
        setIsRegistered(false);
      }
    }
    checkIfRegistered();
  }, [id, userId, validId]);

  const handleRegister = async () => {
    if (!userId) {
      setOpenLogin(true);
      return;
    }
    try {
      const response = await fetch(
        "http://localhost:5001/api/registrationevents",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId, eventId: id }),
        }
      );
      if (response.status === 400) {
        // Already registered for this event
        setIsRegistered(true);
        return;
      }
      if (!response.ok) throw new Error("Failed to register");
      const res = await response.json();
      setIsRegistered(true);
      navigate(`/ticket/${res.id}`); // Only for new registration
    } catch {
      setOpen(true);
    }
  };

  const handleDeregister = async () => {
    if (!userId) {
      setOpenLogin(true);
      return;
    }
    try {
      await fetch("http://localhost:5001/api/registrationevents", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, eventId: id }),
      });
      setIsRegistered(false);
    } catch (e) {}
  };

  const handleClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setOpen(false);
    setOpenLogin(false);
  };

  if (!isLoading && (!event || !validId)) {
    return (
      <Container maxWidth="lg" sx={{ mt: 10 }}>
        <Typography variant="h4" align="center" color="error">
          Event not found
        </Typography>
      </Container>
    );
  }

  return !isLoading && event ? (
    <Container maxWidth="lg" sx={{ mt: 10 }}>
      <Grid sx={{ bgcolor: "#1c2c7c", color: "white" }}>
        <CardMedia
          component="img"
          sx={{ height: 500 }}
          image="https://res.cloudinary.com/dm3ctxljb/image/upload/v1753764679/meeting_jmoqc6.png"
          alt="Event"
        />
        <Box sx={{ p: 3 }}>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            {event.title}
          </Typography>
          <Typography variant="body2" sx={{ mb: 1 }}>
            <CalendarTodayIcon /> Date:{" "}
            {new Date(event.date).toLocaleDateString()}
          </Typography>
          <Typography variant="body2" sx={{ mb: 1 }}>
            <AccessTimeIcon /> Time:
            {new Date(
              new Date(event.date).getTime() - (5 * 60 + 30) * 60 * 1000
            ).toLocaleString("en-IN", {
              year: "numeric",
              month: "2-digit",
              day: "2-digit",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </Typography>
          <Typography variant="body2" sx={{ mb: 1 }}>
            <LocationPinIcon /> Location: {event.location}
          </Typography>
          <Typography variant="body2" sx={{ mt: 2 }}>
            Description: {event.description}
          </Typography>
        </Box>
      </Grid>
      <Stack direction="row" spacing={2} sx={{ my: 2 }}>
        <Button
          variant="contained"
          fullWidth
          color="primary"
          disabled={isRegistered}
          onClick={handleRegister}
        >
          Register
        </Button>
        <Button
          variant="outlined"
          fullWidth
          color="secondary"
          disabled={!isRegistered}
          onClick={handleDeregister}
        >
          Deregister
        </Button>
      </Stack>
      <Snackbar
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
        open={open}
        autoHideDuration={5000}
        onClose={handleClose}
        message="Please Login to Register"
      />
      <Snackbar
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
        open={openLogin}
        autoHideDuration={5000}
        onClose={handleClose}
        message="Please Login First!"
      />
    </Container>
  ) : null;
};

export default EventDetailPage;
