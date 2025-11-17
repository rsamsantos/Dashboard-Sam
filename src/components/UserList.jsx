// src/components/UserList.jsx
import React from "react";
import { Paper, List, ListItem, ListItemAvatar, ListItemText, Avatar } from "@mui/material";

// Import your local images from src/assets (place images in that folder)
import philPic from "../assets/phil.jpg";
import samuelPic from "../assets/samuel.jpg";
import eathanPic from "../assets/eathan.jpg";
import angeloPic from "../assets/angelo.jpg";

const users = [
  { id: 1, name: "Phil Ernest Marquez", time: "Elementary", avatar: philPic },
  { id: 2, name: "Samuel Kurt Queliza", time: "High School", avatar: samuelPic },
  { id: 3, name: "Eathan Gianan", time: "Senior High School", avatar: eathanPic },
  { id: 4, name: "Angelo Presentacion Lee", time: "College", avatar: angeloPic },
];

export default function UserList({ compact = false }) {
  return (
    <Paper sx={{ width: "100%", p: compact ? 0.5 : 1 }}>
      <List sx={{ py: 0 }}>
        {users.map((u, i) => (
          <ListItem key={u.id} divider={i < users.length - 1} sx={{ py: compact ? 0.5 : 1 }}>
            <ListItemAvatar>
              <Avatar
                src={u.avatar}
                alt={u.name}
                sx={{ width: compact ? 34 : 40, height: compact ? 34 : 40, borderRadius: 1, objectFit: "cover" }}
              />
            </ListItemAvatar>
            <ListItemText
              primary={u.name}
              secondary={u.time}
              primaryTypographyProps={{ fontWeight: 700, fontSize: compact ? 13 : 15 }}
              secondaryTypographyProps={{ fontSize: compact ? 11 : 12 }}
            />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
}
