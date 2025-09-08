import React, { useState } from "react";
import { Box, Button, Link, TextField, Typography, Alert } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { signup } from "../../utils/auth";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSignup = () => {
    if (!email || !password) {
      setError("All fields are required.");
      return;
    }

    const result = signup(email, password);
    if (result.success) {
      setError("");
      navigate("/login");
    } else {
      setError(result.message);
    }
  };

  return (
    <Box sx={{ display: "flex", height: "100vh" }}>
      {/* Left Side (Signup Form) */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          bgcolor: "white",
        }}
      >
        <Typography
          variant="h5"
          sx={{ color: "#1DA1F2", fontWeight: "bold", mb: 4 }}
        >
          FlowState
        </Typography>

        <Box sx={{ width: "350px", textAlign: "left" }}>
          <Typography variant="h6" sx={{ mb: 1 }}>
            Sign Up
          </Typography>
          <Typography variant="body2" sx={{ mb: 3, color: "gray" }}>
            Create your account to get started.
          </Typography>

          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          <Typography variant="body2" sx={{ fontWeight: 500, mb: 1 }}>
            Business Email Address
          </Typography>
          <TextField
            fullWidth
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="username@domain.com"
            variant="outlined"
            size="small"
            sx={{ mb: 2 }}
          />

          <Typography variant="body2" sx={{ fontWeight: 500, mb: 1 }}>
            Password
          </Typography>
          <TextField
            fullWidth
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter Password"
            variant="outlined"
            size="small"
            sx={{ mb: 2 }}
          />

          <Button
            fullWidth
            variant="contained"
            onClick={handleSignup}
            sx={{
              backgroundColor: "#1DA1F2",
              textTransform: "none",
              fontWeight: "bold",
              py: 1,
              fontSize: "1rem",
              "&:hover": { backgroundColor: "#1A91DA" },
            }}
          >
            Sign Up
          </Button>

          <Typography
            variant="body2"
            sx={{ mt: 2, textAlign: "center", color: "gray" }}
          >
            Already have an account?{" "}
            <Link href="/login" underline="hover">
              Login
            </Link>
          </Typography>
        </Box>
      </Box>

      {/* Right Side */}
      <Box
        sx={{
          flex: 1,
          bgcolor: "#0a285f",
          color: "white",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          px: 5,
        }}
      >
        <Typography
          variant="h5"
          sx={{ fontWeight: "bold", lineHeight: 1.5, maxWidth: "400px" }}
        >
          Drive Better Decisions with Centralized Performance & Account
          Intelligence.
        </Typography>
      </Box>
    </Box>
  );
}
