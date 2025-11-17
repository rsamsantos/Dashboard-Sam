import React from "react";
import { Grid, Paper, Box, Typography } from "@mui/material";
import UserList from "./UserList";
import UserTable from "./UserTable";

export default function MainContent() {
  return (
    <Box sx={{ px: 3, py: 2 }}>
      <Grid container spacing={3} alignItems="flex-start">
        {/* left profile card (large) */}
        <Grid item xs={12} md={3} lg={3}>
          <Paper
            elevation={0}
            sx={{
              borderRadius: 2,
              p: 3,
              minHeight: 360,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 6px 18px rgba(16,24,40,0.04)"
            }}
          >
            {/* keep the content as-is — replace with your existing Profile card markup */}
            <Box
              sx={{
                width: 160,
                height: 160,
                borderRadius: "50%",
                mb: 2,
                bgcolor: "background.paper",
                overflow: "hidden"
              }}
            >
              {/* add your profile <img> or Avatar here */}
            </Box>

            <Typography variant="h6" sx={{ fontWeight: 800, mb: 0.5 }}>
              Sam Santos
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Her facecard never declines.
            </Typography>
            <Box sx={{ display: "flex", gap: 1 }}>
              <Box component="button" sx={{ px: 2, py: 0.5, borderRadius: 1, bgcolor: "primary.main", color: "#fff", border: "none" }}>
                FOLLOW
              </Box>
              <Box component="button" sx={{ px: 2, py: 0.5, borderRadius: 1, bgcolor: "background.default", border: "1px solid rgba(0,0,0,0.06)" }}>
                MESSAGE
              </Box>
            </Box>
          </Paper>
        </Grid>

        {/* center column: small people list card above table */}
        <Grid item xs={12} md={6} lg={6}>
          <Grid container direction="column" spacing={3}>
            <Grid item>
              <Paper
                elevation={0}
                sx={{
                  borderRadius: 2,
                  p: 1.25,
                  boxShadow: "0 6px 18px rgba(16,24,40,0.04)"
                }}
              >
                <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 1 }}>
                  Profile
                </Typography>
                <UserList />
              </Paper>
            </Grid>

            <Grid item>
              <Paper
                elevation={0}
                sx={{
                  borderRadius: 2,
                  p: 1,
                  boxShadow: "0 6px 18px rgba(16,24,40,0.04)"
                }}
              >
                <UserTable />
              </Paper>
            </Grid>
          </Grid>
        </Grid>

        {/* right widgets column */}
        <Grid item xs={12} md={3} lg={3}>
          <Grid container direction="column" spacing={3}>
            <Grid item>
              <Paper sx={{ borderRadius: 2, p: 2, minHeight: 110, boxShadow: "0 6px 18px rgba(16,24,40,0.04)" }}>
                <Typography sx={{ fontWeight: 700 }}>Welcome!</Typography>
                <Typography variant="body2" color="text.secondary">Thanks for joining</Typography>
              </Paper>
            </Grid>

            <Grid item>
              <Paper sx={{ borderRadius: 2, p: 2, boxShadow: "0 6px 18px rgba(16,24,40,0.04)" }}>
                <Typography sx={{ fontWeight: 700 }}>What is this dashboard?</Typography>
              </Paper>
            </Grid>

            <Grid item>
              <Paper sx={{ borderRadius: 2, p: 2, boxShadow: "0 6px 18px rgba(16,24,40,0.04)" }}>
                <Typography sx={{ fontWeight: 700 }}>How to edit theme?</Typography>
              </Paper>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
}