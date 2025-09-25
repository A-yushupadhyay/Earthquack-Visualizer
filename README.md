# 🌍 Earthquake Visualizer

## 🔹 Goal

![Screenshot](https://github.com/user-attachments/assets/8dd1edb5-a571-40a3-99e0-a0ca2951f575)

Build a **real-time earthquake visualizer** that:

- Fetches **USGS Earthquake Data API** (GeoJSON)  
  Example: [USGS Feed](https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson)
- Displays earthquakes on an **interactive map** (Leaflet.js)
- Shows **markers sized by magnitude** with popups containing **place, time, depth**
- Includes a **side panel** with earthquake list (search + filter by magnitude)
- Adds **LLM integration**:
  - “Summarize earthquakes in last 24h” → ChatGPT generates a human-readable summary
  - “Risk analysis” → short LLM explanation based on magnitude distribution
- Polished with **Tailwind v3.4** and fully **responsive UI**

---

## 🔹 Tech Stack

```
React (Vite)               — fast dev setup
TailwindCSS v3.4           — clean styling, responsive
Leaflet.js + React-Leaflet — interactive map rendering
LLM integration:
  Option 1: OpenAI API (requires key)
  Option 2: UI mock + shared ChatGPT link (if no key)
Deployment: CodeSandbox / Vercel
🔹 Features (Milestones)
Core Map UI

Render map with Leaflet

Fetch earthquake data (past 24h)

Add markers (color by depth, size by magnitude)
```

Details & Interactions

Popup on marker: location, time, magnitude, depth

Side panel list (sortable & searchable)

LLM Features

Button: “Summarize Data” → generates quick summary of past 24h events

Button: “Risk Insights” → explains local earthquake risk

Polish & UX

Tailwind-styled controls (floating filter card, button styles)

Loading + error states

Mobile responsive (map full width, side panel collapses)

Submission Package

Deployed app link

🔹 File/Folder Structure
```
earthquake-visualizer/
 ┣ src/
 ┃ ┣ api/ask.js             # OpenAI API integration
 ┃ ┣ components/
 ┃ ┃ ┣ MapView.jsx          # Main map component
 ┃ ┃ ┣ EarthquakeList.jsx   # Side panel with list
 ┃ ┃ ┣ Filters.jsx          # Filter controls
 ┃ ┃ ┗ LLMPanel.jsx         # Summary + insights panel
 ┃ ┣ hooks/
 ┃ ┃ ┗ useEarthquakes.js    # Custom fetch hook
 ┃ ┣ App.jsx
 ┃ ┗ main.jsx
 ┣ public/
 ┃ ┗ index.html
 ┣ package.json
 ┣ tailwind.config.js
 ┗ README.md
 ```
🔹 Earthquake Data Summary (Last 24h)
Number of earthquakes: dynamic from API

Average magnitude: calculated from data

Largest event: largest magnitude + location

General risk message: Short, human-friendly summary

🔹 Risk Insights
Given the list of magnitudes: [ ... ]

Explain briefly what it means for local populations

Keep under 3 sentences, simple language

🔹 Extra Points / Enhancements
Show magnitude clusters (circle size increases with magnitude)

Add legend (color = depth, size = magnitude)

Make filters interactive (slider updates map in real-time)

✅ Highlights
High-impact live data visualization

MNC-level polish with Tailwind styling

Author: Ayush Upadhyay

yaml
```

If you want, I can also **add a “Live Demo” badge and OpenAI integration note** to make it look fully professional in the GitHub repo.  

Do you want me to do that next?
```
