import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  TextField,
  Button,
  Grid,
  Typography,
  Avatar,
  Divider,
} from "@mui/material";
import { deepPurple } from "@mui/material/colors";
import axios from "axios";

const ProfilePage = () => {
  const [profile, setProfile] = useState(null);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);

  // Replace this with logged-in username (from auth context / localStorage)
  const username = "testuser";

  useEffect(() => {
    axios
      .get(`http://localhost:8080/api/profile/me?username=${username}`)
      .then((res) => {
        setProfile(res.data);
        setFormData(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [username]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = () => {
    axios
      .put(`http://localhost:8080/api/profile/${formData.id}`, formData)
      .then((res) => {
        alert("✅ Profile updated successfully!");
        setProfile(res.data);
      })
      .catch((err) => {
        console.error(err);
        alert("❌ Error updating profile");
      });
  };

  if (loading) return <Typography align="center">Loading...</Typography>;

  return (
    <Grid
      container
      justifyContent="center"
      sx={{ marginTop: 6, padding: 2, backgroundColor: "#f4f6f8", minHeight: "100vh" }}
    >
      <Grid item xs={12} md={8}>
        <Card
          sx={{
            borderRadius: 4,
            boxShadow: "0px 8px 24px rgba(0,0,0,0.12)",
            backgroundColor: "#fff",
          }}
        >
          <CardHeader
            avatar={
              <Avatar sx={{ bgcolor: deepPurple[500], width: 64, height: 64, fontSize: 24 }}>
                {formData.firstName ? formData.firstName[0].toUpperCase() : "U"}
              </Avatar>
            }
            title={
              <Typography variant="h5" sx={{ fontWeight: "bold", color: "#333" }}>
                My Profile
              </Typography>
            }
            subheader="Update your personal information"
            sx={{ backgroundColor: "#fafafa", paddingY: 2 }}
          />

          <Divider />

          <CardContent sx={{ padding: 4 }}>
            {/* Personal Info Section */}
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2, color: "#444" }}>
              👤 Personal Information
            </Typography>
            <Grid container spacing={2} mb={3}>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="First Name"
                  name="firstName"
                  value={formData.firstName || ""}
                  onChange={handleChange}
                  fullWidth
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Last Name"
                  name="lastName"
                  value={formData.lastName || ""}
                  onChange={handleChange}
                  fullWidth
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Username"
                  name="username"
                  value={formData.username || ""}
                  fullWidth
                  disabled
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Email"
                  name="email"
                  value={formData.email || ""}
                  onChange={handleChange}
                  fullWidth
                  variant="outlined"
                />
              </Grid>
            </Grid>

            {/* Address Section */}
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2, color: "#444" }}>
              🏡 Address
            </Typography>
            <Grid container spacing={2} mb={3}>
              <Grid item xs={12}>
                <TextField
                  label="Address"
                  name="address"
                  value={formData.address || ""}
                  onChange={handleChange}
                  fullWidth
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  label="City"
                  name="city"
                  value={formData.city || ""}
                  onChange={handleChange}
                  fullWidth
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  label="Country"
                  name="country"
                  value={formData.country || ""}
                  onChange={handleChange}
                  fullWidth
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  label="Postal Code"
                  name="postalCode"
                  value={formData.postalCode || ""}
                  onChange={handleChange}
                  fullWidth
                  variant="outlined"
                />
              </Grid>
            </Grid>

            {/* About Section */}
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2, color: "#444" }}>
              📝 About Me
            </Typography>
            <TextField
              label="About Me"
              name="about"
              value={formData.about || ""}
              onChange={handleChange}
              fullWidth
              multiline
              rows={3}
              variant="outlined"
              sx={{ mb: 3 }}
            />

            {/* Role */}
            <TextField
              label="Role"
              name="role"
              value={formData.role || ""}
              fullWidth
              disabled
              variant="outlined"
              sx={{ mb: 3 }}
            />

            {/* Update Button */}
            <div style={{ textAlign: "right" }}>
              <Button
                variant="contained"
                size="large"
                onClick={handleUpdate}
                sx={{
                  borderRadius: 2,
                  paddingX: 4,
                  paddingY: 1.5,
                  fontWeight: "bold",
                  background: "linear-gradient(45deg, #673ab7, #9c27b0)",
                  "&:hover": {
                    background: "linear-gradient(45deg, #5e35b1, #8e24aa)",
                  },
                }}
              >
                Save Changes
              </Button>
            </div>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default ProfilePage;
