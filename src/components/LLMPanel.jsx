import { useState } from "react";
import { askLLM } from "../api/ask";
import { X, Bot } from "lucide-react"; // icons
import React from "react";
export default function LLMPanel({ earthquakes }) {
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  function buildSummaryPrompt() {
    const count = earthquakes.length;
    const largest = earthquakes.reduce(
      (max, eq) => (eq.magnitude > max.magnitude ? eq : max),
      earthquakes[0] || { magnitude: 0, place: "N/A" }
    );
    const avgMag =
      earthquakes.reduce((sum, eq) => sum + (eq.magnitude || 0), 0) /
      (earthquakes.length || 1);

    return `Summarize the earthquake data from the last 24 hours:
- Total events: ${count}
- Average magnitude: ${avgMag.toFixed(2)}
- Largest event: Magnitude ${largest.magnitude?.toFixed(1)} at ${largest.place}
Provide a short, human-friendly summary.`;
  }

  function buildRiskPrompt() {
    const magnitudes = earthquakes.map((eq) => eq.magnitude);
    return `Given this list of magnitudes: [${magnitudes
      .slice(0, 20)
      .map((m) => m?.toFixed(1))
      .join(", ")}], explain in under 3 sentences what this means for local populations (risk perspective). Keep it simple.`;
  }

  async function handleAsk(promptType) {
    setLoading(true);
    setResponse("");

    const prompt =
      promptType === "summary" ? buildSummaryPrompt() : buildRiskPrompt();

    try {
      const answer = await askLLM(prompt);
      setResponse(answer);
    } catch (err) {
      console.error("OpenAI API failed, using mock:", err);
      setResponse(
        promptType === "summary"
          ? "Mock summary: Most earthquakes are minor, strongest around M6."
          : "Mock risk: Mostly safe, very low population risk."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* Always visible toggle icon */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="absolute top-4 right-4 z-[1100] bg-gray-800 text-white p-2 rounded-md shadow-lg"
        >
          <Bot size={20} />
        </button>
      )}

      {/* AI Insights drawer */}
      {open && (
        <div className="absolute top-4 right-4 w-80 bg-gray-900/95 text-white p-4 rounded-lg shadow-lg z-[1000] flex flex-col animate-slideIn">
          {/* Header with close */}
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-lg font-bold">AI Insights</h2>
            <button
              onClick={() => setOpen(false)}
              className="bg-gray-700 p-1 rounded"
            >
              <X size={18} />
            </button>
          </div>

          <div className="flex gap-2 mb-3">
            <button
              onClick={() => handleAsk("summary")}
              className="flex-1 bg-blue-600 hover:bg-blue-700 px-3 py-2 rounded text-sm"
            >
              Summarize
            </button>
            <button
              onClick={() => handleAsk("risk")}
              className="flex-1 bg-green-600 hover:bg-green-700 px-3 py-2 rounded text-sm"
            >
              Risk Insights
            </button>
          </div>

          <div className="flex-1 overflow-y-auto bg-gray-800 p-2 rounded text-sm min-h-[100px]">
            {loading ? (
              <p className="animate-pulse text-gray-400">Thinking...</p>
            ) : response ? (
              <pre className="whitespace-pre-wrap">{response}</pre>
            ) : (
              <p className="text-gray-400">Click a button to get AI insights.</p>
            )}
          </div>
        </div>
      )}
    </>
  );
}


