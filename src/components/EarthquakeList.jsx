import { useState } from "react";
import { X, List } from "lucide-react"; // icons
import React from "react";

export default function EarthquakeList({ earthquakes, onSelect }) {
  const [search, setSearch] = useState("");
  const [minMag, setMinMag] = useState(0);
  const [open, setOpen] = useState(false);

  // Filtered list
  const filtered = earthquakes.filter(
    (eq) =>
      eq.magnitude >= minMag &&
      eq.place.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      {/* Always visible toggle icon */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="absolute top-4 left-4 z-[1100] bg-gray-800 text-white p-2 rounded-md shadow-lg"
        >
          <List size={20} />
        </button>
      )}

      {/* Sidebar drawer */}
      {open && (
        <div className="absolute top-0 left-0 h-full w-80 bg-gray-900/95 text-white p-4 flex flex-col shadow-lg z-[1000] animate-slideIn">
          {/* Header with close */}
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-xl font-bold">Earthquakes (24h)</h2>
            <button
              onClick={() => setOpen(false)}
              className="bg-gray-700 p-1 rounded"
            >
              <X size={18} />
            </button>
          </div>

          {/* Search input */}
          <input
            type="text"
            placeholder="Search by place..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="mb-3 p-2 w-full rounded bg-gray-800 border border-gray-700 text-sm"
          />

          {/* Magnitude filter */}
          <label className="text-sm mb-1">Min Magnitude: {minMag}</label>
          <input
            type="range"
            min="0"
            max="8"
            step="0.1"
            value={minMag}
            onChange={(e) => setMinMag(parseFloat(e.target.value))}
            className="mb-4 w-full"
          />

          {/* List */}
          <div className="flex-1 overflow-y-auto space-y-2 pr-2">
            {filtered.length === 0 && (
              <p className="text-sm text-gray-400">No earthquakes found.</p>
            )}
            {filtered.map((eq) => (
              <div
                key={eq.id}
                className="p-2 rounded bg-gray-800 hover:bg-gray-700 cursor-pointer"
                onClick={() => onSelect(eq)}
              >
                <p className="font-semibold">
                  M {eq.magnitude?.toFixed(1)} — {eq.place}
                </p>
                <p className="text-xs text-gray-400">
                  {eq.time.toLocaleString(undefined, {
                    dateStyle: "short",
                    timeStyle: "short"
                  })}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}


