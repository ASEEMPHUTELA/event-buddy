import React, { useState } from "react";
import { useNavigate } from "react-router";
import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  Snackbar,
  CircularProgress,
} from "@mui/material";
import { register } from "../services/auth";

const RegisterPage = () => {
  const [credentials, setCredentials] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleClose = (event, reason) => {
    if (reason === "clickaway") return;
    setOpen(false);
  };

  const validateFields = () => {
    const tempErrors = {};
    if (!credentials.name.trim()) tempErrors.name = "This field is required";
    if (!credentials.email.trim()) tempErrors.email = "This field is required";
    if (!credentials.password.trim())
      tempErrors.password = "This field is required";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleRegister = async () => {
    if (!validateFields()) return;

    // Build explicit payload to ensure the password field is sent
    const payload = {
      name: credentials.name.trim(),
      email: credentials.email.trim(),
      password: credentials.password, // <-- send actual password string
      role: "user",
    };

    // Helpful debug log (remove in production)
    // You should see `password` (not `hasPassword`) in the console

    setLoading(true);
    try {
      await register(payload);
      setLoading(false);
      navigate("/login");
    } catch (err) {
      setLoading(false);
      console.error("Register error:", err);
      setOpen(true);
    }
  };

  const handleChange = (e, field) => {
    setCredentials((prev) => ({ ...prev, [field]: e.target.value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 10 }}>
      <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Register
        </Typography>

        <Box component="form" noValidate>
          <TextField
            fullWidth
            required
            label="Name"
            type="text"
            variant="outlined"
            margin="normal"
            value={credentials.name}
            onChange={(e) => handleChange(e, "name")}
            error={!!errors.name}
            helperText={errors.name}
            autoComplete="name"
          />

          <TextField
            fullWidth
            required
            label="Email Address"
            type="email"
            variant="outlined"
            margin="normal"
            value={credentials.email}
            onChange={(e) => handleChange(e, "email")}
            error={!!errors.email}
            helperText={errors.email}
            autoComplete="email"
          />

          <TextField
            fullWidth
            required
            label="Password"
            type="password"
            variant="outlined"
            margin="normal"
            value={credentials.password}
            onChange={(e) => handleChange(e, "password")}
            error={!!errors.password}
            helperText={errors.password}
            autoComplete="new-password"
          />

          <Button
            variant="contained"
            size="large"
            onClick={handleRegister}
            sx={{ mt: 3, borderRadius: 1, backgroundColor: "#2e45a8" }}
            disabled={loading}
          >
            {loading ? <CircularProgress size={22} /> : "Register"}
          </Button>
        </Box>

        <Snackbar
          anchorOrigin={{ vertical: "top", horizontal: "right" }}
          open={open}
          autoHideDuration={3000}
          onClose={handleClose}
          message="User Already Registered!!"
        />
      </Paper>
    </Container>
  );
};

export default RegisterPage;
