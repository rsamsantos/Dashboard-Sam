// src/layout/Sidebar.jsx
import React from "react";
import { Drawer, Toolbar, List, ListItemButton, ListItemIcon, ListItemText, Avatar, Typography, Box } from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PersonIcon from "@mui/icons-material/Person";
import PeopleIcon from "@mui/icons-material/People";
import TableChartIcon from "@mui/icons-material/TableChart";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import NotificationsIcon from "@mui/icons-material/Notifications";

export default function Sidebar({ drawerWidth, topbarHeight }) {
  const items = [
    { label: "Dashboard", icon: <DashboardIcon />, id: "dashboard" },
    { label: "Profile", icon: <PersonIcon />, id: "profile" },
    { label: "Users", icon: <PeopleIcon />, id: "list" },
    { label: "Table", icon: <TableChartIcon />, id: "table" },
    { label: "FAQ", icon: <HelpOutlineIcon />, id: "faq" },
    { label: "Notifications", icon: <NotificationsIcon />, id: "notifications" }, // new
  ];

  const scrollTo = id => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        "& .MuiDrawer-paper": { width: drawerWidth, mt: `${topbarHeight}px`, boxSizing: "border-box", bgcolor: "#E0BBFF" },
      }}
    >
      <Toolbar />
      <Box sx={{ display: "flex", alignItems: "center", px: 2, py: 2, mt: -2 }}>
        <Avatar sx={{ bgcolor: "#4B0082", mr: 1 }}>SS</Avatar>
        <Box>
          <Typography variant="subtitle1" fontWeight={700} color="#4B0082">Sam Santos</Typography>
          <Typography variant="caption" color="#4B0082">Admin</Typography>
        </Box>
      </Box>
      <List sx={{ mt: 0 }}> {/* moves nav items upward */}
        {items.map(item => (
          <ListItemButton key={item.id} onClick={() => scrollTo(item.id)}>
            <ListItemIcon sx={{ color: "#4B0082" }}>{item.icon}</ListItemIcon>
            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}
      </List>
    </Drawer>
  );
}
