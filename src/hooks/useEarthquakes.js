import { useEffect, useState } from "react";

// USGS endpoint: Past day earthquakes, all magnitudes
const USGS_URL =
  "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson";

export default function useEarthquakes() {
  const [earthquakes, setEarthquakes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function fetchData() {
    try {
      setLoading(true);
      const res = await fetch(USGS_URL);
      if (!res.ok) throw new Error("Failed to fetch earthquake data");
      const data = await res.json();

      // Parse GeoJSON features into simplified objects
      const parsed = data.features.map((f) => ({
        id: f.id,
        magnitude: f.properties.mag,
        place: f.properties.place,
        time: new Date(f.properties.time),
        depth: f.geometry.coordinates[2],
        coordinates: [f.geometry.coordinates[1], f.geometry.coordinates[0]] // [lat, lon]
      }));

      setEarthquakes(parsed);
      setError(null);
    } catch (err) {
      console.error("Error fetching earthquakes:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();

    // Auto-refresh every 5 minutes
    const interval = setInterval(fetchData, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  return { earthquakes, loading, error };
}
