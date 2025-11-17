// src/layout/Topbar.jsx
import React from "react";
import { AppBar, Toolbar, Typography, IconButton, Badge, Menu, MenuItem, Divider, ListItemText } from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";
import Avatar from "@mui/material/Avatar";

export default function Topbar({ topbarHeight }) {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const notifications = [
    { id: 1, title: "Welcome", body: "Thanks for joining the dashboard", unread: true },
    { id: 2, title: "UI Update", body: "New components added", unread: true },
  ];
  const unreadCount = notifications.filter(n => n.unread).length;

  const handleOpen = e => setAnchorEl(e.currentTarget);
  const handleClose = () => setAnchorEl(null);

  return (
    <AppBar position="fixed" sx={{ height: topbarHeight, bgcolor: "#D9B2FF", boxShadow: 3 }}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between", px: 2 }}>
        <Typography variant="h6" fontWeight={700} color="white">DASHBOARD</Typography>
        <div style={{ display: "flex", alignItems: "center" }}>
          <IconButton onClick={handleOpen} sx={{ mr: 1 }}>
            <Badge badgeContent={unreadCount} color="secondary">
              <NotificationsIcon sx={{ color: "#4B0082" }} />
            </Badge>
          </IconButton>
          <Avatar sx={{ bgcolor: "#4B0082" }}>SS</Avatar>
        </div>
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleClose}
          PaperProps={{ sx: { width: 300 } }}
        >
          <Typography sx={{ px: 2, py: 1, fontWeight: 700 }}>Notifications</Typography>
          <Divider />
          {notifications.map(n => (
            <MenuItem key={n.id} sx={{ bgcolor: n.unread ? "rgba(203,153,255,0.2)" : "inherit" }}>
              <ListItemText primary={n.title} secondary={n.body} />
            </MenuItem>
          ))}
        </Menu>
      </Toolbar>
    </AppBar>
  );
}
