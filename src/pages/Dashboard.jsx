// src/pages/Dashboard.jsx
import React from "react";
import { Grid, Box, Typography } from "@mui/material";
import ProfileCard from "../components/ProfileCard";
import UserList from "../components/UserList";
import NotificationSummary from "../components/NotificationSummary";
import UserTable from "../components/UserTable";
import FaqAccordion from "../components/FaqAccordion";

export default function Dashboard() {
  return (
    <Box sx={{ width: "100%", bgcolor: "#FFE6EE", p: 2 }}>
      <Typography variant="h4" fontWeight={700} sx={{ mb: 2 }}>
        Profile
      </Typography>

      <Grid container spacing={2} sx={{ width: "100%", m: 0, alignItems: "flex-start" }}>
        {/* Left: ProfileCard */}
        <Grid item xs={12} md={3} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <Box id="profile" sx={{ px: 1 }}>
            <ProfileCard />
          </Box>
        </Grid>

        {/* Middle: UserList above UserTable */}
        <Grid item xs={12} md={6} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <Box id="list" sx={{ px: 1, flex: "0 0 auto" }}>
            <UserList />
          </Box>
          <Box id="table" sx={{ px: 1, flex: "1 1 auto", minHeight: 0 }}>
            <UserTable />
          </Box>
        </Grid>

        {/* Right: NotificationSummary + FaqAccordion */}
        <Grid item xs={12} md={3} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <Box id="notifications" sx={{ px: 1, flex: "0 0 auto" }}>
            <NotificationSummary />
          </Box>
          <Box id="faq" sx={{ px: 1, flex: "1 1 auto", minHeight: 0 }}>
            <FaqAccordion />
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}
