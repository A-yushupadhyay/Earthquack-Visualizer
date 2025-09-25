import React from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import useEarthquakes from "./hooks/useEarthquakes";
import EarthquakeList from "./components/EarthquakeList";
import LLMPanel from "./components/LLMPanel";

// Fix Leaflet default marker icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png"
});

// Helper component to fly map
function FlyTo({ coords }) {
  const map = useMap();
  if (coords) map.flyTo(coords, 6, { duration: 2 });
  return null;
}

export default function App() {
  const { earthquakes, loading, error } = useEarthquakes();
  const [selected, setSelected] = React.useState(null);

  return (
    <div className="h-screen w-screen relative">
      {/* Sidebar */}
      <EarthquakeList earthquakes={earthquakes} onSelect={setSelected} />

      {/* AI Insights */}
      <LLMPanel earthquakes={earthquakes} />

      <MapContainer
        center={[20, 0]}
        zoom={2}
        className="h-full w-full"
        scrollWheelZoom={true}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
        />

        {/* Loading & error banners */}
        {loading && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-black/70 px-3 py-1 rounded text-sm">
            Loading earthquakes...
          </div>
        )}
        {error && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-red-600 px-3 py-1 rounded text-sm">
            {error}
          </div>
        )}

        {/* Fly to selected */}
        {selected && <FlyTo coords={selected.coordinates} />}

        {/* Earthquake markers */}
        {earthquakes.map((eq) => (
          <Marker key={eq.id} position={eq.coordinates}>
            <Popup>
              <div>
                <p className="font-bold">
                  M {eq.magnitude?.toFixed(1)} - {eq.place}
                </p>
                <p>Depth: {eq.depth} km</p>
                <p>
                  Time:{" "}
                  {eq.time.toLocaleString(undefined, {
                    dateStyle: "short",
                    timeStyle: "short"
                  })}
                </p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
