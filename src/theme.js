// src/theme.js
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#C084FC", contrastText: "#fff" }, // darker purple
    secondary: { main: "#A855F7", contrastText: "#fff" }, // darker pink/purple
    info: { main: "#D8B4FE" }, // lavender
    background: { default: "#FFE6EE", paper: "#FFF0FA" },
  },
  shape: { borderRadius: 12 },
});

export default theme;
