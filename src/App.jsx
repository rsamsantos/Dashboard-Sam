import React from "react";
import { Box, CssBaseline, ThemeProvider } from "@mui/material";
import theme from "./theme";
import Topbar from "./layout/topbar_temp";
import Sidebar from "./layout/sidebar_temp";
import Dashboard from "./pages/Dashboard";

const DRAWER_WIDTH = 260;
const TOPBAR_HEIGHT = 64;

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: "flex", height: "100vh", bgcolor: "background.default" }}>
        <Topbar topbarHeight={TOPBAR_HEIGHT} />
        <Sidebar drawerWidth={DRAWER_WIDTH} topbarHeight={TOPBAR_HEIGHT} />
        <Box
          component="main"
          sx={{
            mt: `${TOPBAR_HEIGHT}px`,
            flex: 1,
            overflow: "auto",
            width: "100%"
          }}
        >
          <Dashboard />
        </Box>
      </Box>
    </ThemeProvider>
  );
}
