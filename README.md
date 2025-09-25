🌍 Earthquake Visualizer 

🔹 Goal


<img width="1920" height="1080" alt="Screenshot (128)" src="https://github.com/user-attachments/assets/8dd1edb5-a571-40a3-99e0-a0ca2951f575" />




Build a real-time earthquake visualizer that:

Fetches USGS Earthquake Data API (GeoJSON)
→ Example: https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson

Displays earthquakes on an interactive map (Leaflet.js).

Shows markers sized by magnitude + popup with details (place, time, depth).

Includes a side panel with earthquake list (search + filter by magnitude).

Adds LLM integration:

“Summarize earthquakes in last 24h” → ChatGPT generates a human-readable summary.

“Risk analysis” → short LLM explanation based on magnitude distribution.

Must be polished with Tailwind v3.4 + responsive UI.

🔹 Tech Stack
```
React (Vite) — fast dev setup.

TailwindCSS v3.4 — clean styling, responsive.

Leaflet.js + React-Leaflet — map rendering.

LLM integration:

Option 1: OpenAI API (if you have a key).

Option 2: UI mock + shared ChatGPT work link (if no key).

Deployment: CodeSandbox / Vercel.
```

🔹 Features (Milestones)
```

Core Map UI

Render map with Leaflet.

Fetch earthquake data (past 24h).

Add markers (color by depth, size by magnitude).

Details & Interactions

Popup on marker: location, time, magnitude, depth.

Side panel list (sortable & searchable).

LLM Features (required)

Button: “Summarize Data” → LLM generates quick summary of past 24h events.

Button: “Risk Insights” → LLM gives context (“Most quakes are low magnitude, minimal risk”).

Polish & UX



Tailwind-styled controls (floating filter card, button styles).

Loading + error states.

Mobile responsive (map full width, side panel collapses).

Submission Package

Deployed app link.
```

🔹 File/Folder Structure
earthquake-visualizer/
 ┣ src/
 ┃ ┣ api/ask.js  # add open ai
 ┃ ┣ components/
 ┃ ┃ ┣ MapView.jsx      # main map
 ┃ ┃ ┣ EarthquakeList.jsx # side panel
 ┃ ┃ ┣ Filters.jsx       # filter controls
 ┃ ┃ ┗ LLMPanel.jsx      # summary + insights
 ┃ ┣ hooks/
 ┃ ┃ ┗ useEarthquakes.js # custom fetch hook
 ┃ ┣ App.jsx
 ┃ ┗ main.jsx
 ┣ public/
 ┃ ┗ index.html
 ┣ package.json
 ┣ tailwind.config.js
 ┗ README.md


Summarize the earthquake data for the last 24 hours:
- Number of earthquakes
- Average magnitude
- Largest event
- General risk message (short, human-friendly)


Risk insights:

Given this list of magnitudes: [..], explain briefly what it means for local populations. Keep it under 3 sentences, simple language.

🔹 Extra Points

Show magnitude clusters (circle size increases with mag).

Add legend (color = depth, size = magnitude).

Make filters interactive (slider updates map in real time).
.

✅ This plan is fully aligned with:

High-impact impression (map + live data visualization).

MNC-level polish with Tailwind styling.

Author -> Ayush Upadhyay
