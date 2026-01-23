import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  InputAdornment,
  Link,
} from "@mui/material";

import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!email || !password) {
      alert("All fields are required");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });

      localStorage.setItem("user", JSON.stringify(res.data));

      if (res.data.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }
    } catch (err) {
      alert("Invalid Email or Password");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #e8f5f1, #d6efe8)",
      }}
    >
      <Card
        sx={{
          width: 460,          // BIGGER FORM
          borderRadius: 4,
          boxShadow: "0 16px 40px rgba(0,0,0,0.12)",
        }}
      >
        <CardContent sx={{ p: 5 }}>
          {/* HEADER */}
          <Box textAlign="center" mb={4}>
            <LocalShippingIcon
              sx={{ fontSize: 56, color: "#1f7a63", mb: 1 }}
            />
            <Typography variant="h4" fontWeight={600}>
              Smart Cargo
            </Typography>
            <Typography
              variant="body1"
              color="text.secondary"
              mt={1}
            >
              Login to your delivery dashboard
            </Typography>
          </Box>

          {/* EMAIL */}
          <TextField
            fullWidth
            label="Email Address"
            margin="normal"
            onChange={(e) => setEmail(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <EmailIcon />
                </InputAdornment>
              ),
            }}
          />

          {/* PASSWORD */}
          <TextField
            fullWidth
            label="Password"
            type="password"
            margin="normal"
            onChange={(e) => setPassword(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockIcon />
                </InputAdornment>
              ),
            }}
          />

          {/* LOGIN BUTTON */}
          <Button
            fullWidth
            size="large"
            variant="contained"
            sx={{
              mt: 4,
              py: 1.4,
              fontSize: "1rem",
              fontWeight: 600,
              backgroundColor: "#2ea98c",
              "&:hover": {
                backgroundColor: "#25997f",
              },
            }}
            onClick={handleLogin}
          >
            Login
          </Button>

          {/* REGISTER LINK */}
          <Typography
            variant="body2"
            textAlign="center"
            mt={4}
          >
            Don’t have an account?{" "}
            <Link
              component="button"
              underline="none"
              fontWeight={600}
              color="#1f7a63"
              onClick={() => navigate("/")}
            >
              Register
            </Link>
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}
