# Cleartrip AI Trip Planner · clickable prototype

Razorpay Design × IIT Guwahati, DesignBuilder take-home.
A web rebuild of the Figma prototype (24 screens) inside a phone frame, with:

- a sliding 5-dot navigator and arrows (or ← → keys) across all 24 screens
- "Notes explanation": numbered pins with the design reasoning and heuristics for each screen
- tips with a highlighted tap target, "Hide tips", "Restart"
- User and AI speech bubbles showing what each is going through on every screen
- real shake detection on 01 (plus "Simulate shake" on desktop), a 450 ms long-press on the trip overview, real timers, drag-to-close sheets, reduced-motion support

All prices, flights, hotels and past-trip details are sample data.

## Run locally
npm install
npm run dev   # http://localhost:3000

Deep link to a screen with its number, e.g. /#12b

## Edit content
- Screen names, bubble text, tips and design notes: src/lib/content.ts
- Screens: src/screens/*.tsx · shared parts: src/components/ui.tsx
