import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  Snackbar,
} from "@mui/material";
import { setAdminStatus, setloginStatus } from "../features/login/login";
import { login } from "../services/auth";

const LoginPage = () => {
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setOpen(false);
  };

  const handleLogin = async () => {
    if (!validateFields()) return;

    try {
      const res = await login(credentials);
      // Debug response
      console.log("Login response:", res.data);

      // Save userId from backend response
      if (res.data.id) {
        localStorage.setItem("userId", res.data.id);
        console.log("Saved userId to localStorage:", res.data.id);
      } else {
        alert(
          "Login response did not include user ID. Response: " +
            JSON.stringify(res.data)
        );
        return;
      }

      if (res.data.userRole === "admin") {
        dispatch(setAdminStatus(true));
        localStorage.setItem("isAdmin", true);
      }
      dispatch(setloginStatus(true));
      navigate("/");
    } catch {
      setOpen(true);
    }
  };

  const validateFields = () => {
    const tempErrors = {};
    if (!credentials.email.trim()) tempErrors.email = "This field is required";
    if (!credentials.password.trim()) {
      tempErrors.password = "This field is required";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e, field) => {
    const tempObj = { ...credentials };
    tempObj[field] = e.target.value;
    setCredentials(tempObj);
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 30 }}>
      <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Log In
        </Typography>

        <Box component="form">
          <TextField
            fullWidth
            required
            label="Email Address"
            variant="outlined"
            margin="normal"
            onChange={(e) => handleChange(e, "email")}
            error={!!errors.email}
            helperText={errors.email}
          />

          <TextField
            fullWidth
            required
            label="Password"
            type="password"
            variant="outlined"
            margin="normal"
            onChange={(e) => handleChange(e, "password")}
            error={!!errors.password}
            helperText={errors.password}
          />

          <Button
            variant="contained"
            size="large"
            onClick={handleLogin}
            sx={{ mt: 3, borderRadius: 1, backgroundColor: "#2e45a8" }}
          >
            LogIn
          </Button>
        </Box>
      </Paper>
      <Snackbar
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
        open={open}
        autoHideDuration={3000}
        onClose={handleClose}
        message="Invalid Credentials!!"
      />
    </Container>
  );
};

export default LoginPage;
