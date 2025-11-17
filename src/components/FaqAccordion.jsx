// src/components/FaqAccordion.jsx
import React from "react";
import { Accordion, AccordionSummary, AccordionDetails, Typography } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const faqs = [
  { q: "Who is Sam Santos?", a: "THE Queen. THE mother. THE perfect." },
  { q: "How many boyfriend did she had?", a: "Impudent! She's NBSB." },
  { q: "Is she single?", a: "Yes, but not available." },
];

export default function FaqAccordion({ compact = false }) {
  return (
    <div style={{ height: "100%", overflow: "auto" }}>
      {faqs.map((f, idx) => (
        <Accordion key={idx} disableGutters>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography fontWeight={700} variant={compact ? "body2" : "subtitle1"}>{f.q}</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography color="text.secondary" variant={compact ? "caption" : "body2"}>{f.a}</Typography>
          </AccordionDetails>
        </Accordion>
      ))}
    </div>
  );
}
