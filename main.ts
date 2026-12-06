import { mkdirSync, writeFileSync } from "node:fs";

// One-line roast of overhyped AI agents (92 chars, single sentence).
// Angle: the hype is a rebrand — same chatbot, new name, new valuation.
const LINE =
  "We renamed the chatbot 'agent', gave it a to-do list, and raised $50 million on the rebrand.";

// Write exactly one line to /output/entry.txt. Never remove /output itself.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
