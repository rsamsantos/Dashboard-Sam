import React from "react";
import Picture from "../assets/sam_profile.jpg";
import { Card, CardContent, Typography, Button, CardActions, Box, Avatar } from "@mui/material";

export default function ProfileCard({ compact = false }) {
  return (
    <Card
      sx={{
        // remove fixed heights so the card fits its contents
        // height: "100%",
        // minHeight: 650,
        minWidth: compact ? 300 : 380, // make card wider without increasing height
        maxWidth: 520,
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        borderRadius: 3,
        alignItems: "center",
        px: 3, // horizontal padding so avatar isn't flush
        py: 2,
        boxSizing: "border-box",
      }}
    >
      {/* Circular Profile Picture with padded wrapper */}
      <Box sx={{ pt: 2 }}>
        <Box sx={{ p: 1, borderRadius: "50%", bgcolor: "background.paper", display: "inline-block" }}>
          <Avatar
            src={Picture}
            alt="Sam Santos"
            sx={{
              width: compact ? 140 : 220, // scale avatar to fit new card width
              height: compact ? 140 : 220,
              border: "3px solid #F9A8D4",
              objectFit: "cover",
              display: "block",
            }}
          />
        </Box>
      </Box>

      {/* Content */}
      <CardContent sx={{ textAlign: "center", py: 1.5 }}>
        <Typography color="purple" gutterBottom variant={compact ? "subtitle1" : "h5"} fontWeight={700}>
          Sam Santos
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Her facecard never declines. She's 10 out of 10.
        </Typography>
      </CardContent>

      {/* Actions */}
      <CardActions sx={{ justifyContent: "center", p: 1 }}>
        <Button
          size={compact ? "small" : "medium"}
          variant="contained"
          sx={{ bgcolor: "#F9A8D4", color: "#fff" }}
        >
          Follow
        </Button>
        <Button size={compact ? "small" : "medium"} variant="outlined">
          Message
        </Button>
      </CardActions>
    </Card>
  );
}
