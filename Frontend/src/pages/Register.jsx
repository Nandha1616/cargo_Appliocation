import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Box,
  Grid,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  InputAdornment,
  Link,
  Divider,
} from "@mui/material";

import StoreIcon from "@mui/icons-material/Store";
import PersonIcon from "@mui/icons-material/Person";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import LockIcon from "@mui/icons-material/Lock";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";

export default function Register() {
  const [shopName, setShopName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const register = async () => {
    if (!shopName || !ownerName || !email || !phone || !password) {
      alert("All fields are required");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/auth/register", {
        shopName,
        ownerName,
        email,
        phone,
        password,
      });

      navigate("/login");
    } catch (error) {
      alert(error.response?.data?.message || "Registration Failed");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#f5f7f6",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Grid
        container
        sx={{
          width: "90%",
          maxWidth: 1200,
          minHeight: "82vh",
          backgroundColor: "#ffffff",
          borderRadius: 3,
          boxShadow: "0 10px 35px rgba(0,0,0,0.08)",
          overflow: "hidden",
        }}
      >
        {/* LEFT – BRANDING */}
        <Grid
          item
          xs={12}
          md={5}
          sx={{
            backgroundColor: "#1f7a63",
            color: "#ffffff",
            display: "flex",
            alignItems: "center",
            px: 6,
          }}
        >
          <Box>
            <LocalShippingIcon sx={{ fontSize: 64, mb: 3 }} />

            <Typography variant="h4" fontWeight={600} gutterBottom>
              Welcome to Smart Cargo
            </Typography>

            <Typography variant="body1" sx={{ opacity: 0.9, maxWidth: 360 }}>
              A modern parcel delivery platform built to manage shipments,
              track parcels, and ensure efficient logistics operations.
            </Typography>

            <Divider sx={{ my: 4, bgcolor: "rgba(255,255,255,0.25)" }} />

            <Typography variant="body2" sx={{ opacity: 0.8 }}>
              Reliable • Scalable • Real-Time
            </Typography>
          </Box>
        </Grid>

        {/* RIGHT – REGISTER FORM */}
        <Grid
          item
          xs={12}
          md={7}
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            px: 4,
          }}
        >
          <Card elevation={0} sx={{ width: "100%", maxWidth: 420 }}>
            <CardContent sx={{ p: 0 }}>
              <Typography variant="h5" fontWeight={600} gutterBottom>
                Create Account
              </Typography>

              <Typography variant="body2" color="text.secondary" mb={3}>
                Register your parcel delivery business
              </Typography>

              <TextField
                fullWidth
                label="Shop Name"
                margin="dense"
                onChange={(e) => setShopName(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <StoreIcon />
                    </InputAdornment>
                  ),
                }}
              />

              <TextField
                fullWidth
                label="Owner Name"
                margin="dense"
                onChange={(e) => setOwnerName(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonIcon />
                    </InputAdornment>
                  ),
                }}
              />

              <TextField
                fullWidth
                label="Email"
                margin="dense"
                onChange={(e) => setEmail(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailIcon />
                    </InputAdornment>
                  ),
                }}
              />

              <TextField
                fullWidth
                label="Phone Number"
                margin="dense"
                onChange={(e) => setPhone(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PhoneIcon />
                    </InputAdornment>
                  ),
                }}
              />

              <TextField
                fullWidth
                label="Password"
                type="password"
                margin="dense"
                onChange={(e) => setPassword(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockIcon />
                    </InputAdornment>
                  ),
                }}
              />

              <Button
                fullWidth
                variant="contained"
                sx={{
                  mt: 3,
                  py: 1.2,
                  fontWeight: 600,
                  backgroundColor: "#2ea98c",
                  "&:hover": {
                    backgroundColor: "#25997f",
                  },
                }}
                onClick={register}
              >
                Register
              </Button>

              <Typography variant="body2" textAlign="center" mt={3}>
                Already have an account?{" "}
                <Link
                  component="button"
                  underline="none"
                  fontWeight={600}
                  color="#1f7a63"
                  onClick={() => navigate("/login")}
                >
                  Login
                </Link>
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
