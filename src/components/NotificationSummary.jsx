// src/components/NotificationSummary.jsx
import React from "react";
import { Paper, List, ListItem, ListItemText, Badge, Box, Button } from "@mui/material";

const initial = [
  { id: 1, title: "Welcome!", subtitle: "Thanks for joining", unread: true },
  { id: 2, title: "Standup", subtitle: "Meeting at 10:00", unread: true },
  { id: 3, title: "UI Update", subtitle: "New components added", unread: false },
];

export default function NotificationSummary({ compact = false }) {
  const [items, setItems] = React.useState(initial);
  const markAll = () => setItems((prev) => prev.map((p) => ({ ...p, unread: false })));

  return (
    <Paper sx={{ height: "100%", display: "flex", flexDirection: "column", py: 0 }}>
      <List sx={{ flex: 1, overflow: "hidden", py: 0 }}>
        {items.map((n) => (
          <ListItem key={n.id} sx={{ py: compact ? 0.5 : 1, bgcolor: n.unread ? "rgba(240,200,255,0.06)" : "inherit" }}>
            <Box sx={{ mr: 1 }}>
              <Badge color="secondary" variant={n.unread ? "dot" : "standard"} />
            </Box>
            <ListItemText
              primary={<Box sx={{ fontWeight: 700, fontSize: compact ? 13 : 14 }}>{n.title}</Box>}
              secondary={<Box sx={{ fontSize: compact ? 11 : 12, color: "text.secondary" }}>{n.subtitle}</Box>}
            />
          </ListItem>
        ))}
      </List>

      <Box sx={{ p: 1, display: "flex", justifyContent: "flex-end" }}>
        <Button size="small" onClick={markAll}>Mark all read</Button>
      </Box>
    </Paper>
  );
}
