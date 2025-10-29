// src/components/QueryBox.js
import React, { useState } from "react";
import API from "../api";

export default function QueryBox() {
  const [q, setQ] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleQuery = async () => {
    if (!q.trim()) return;
    setLoading(true);
    setResults([]);
    try {
      const res = await API.post("/query", { query: q });
      setResults(res.data.results || []);
    } catch (e) {
      console.error(e);
      alert("Query failed (check console)");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ border: "1px solid #ddd", padding: 12 }}>
      <h3>Ask your documents</h3>
      <textarea
        rows={3}
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Type your question..."
        style={{ width: "100%" }}
      />
      <button onClick={handleQuery} disabled={loading} style={{ marginTop: 8 }}>
        {loading ? "Searching…" : "Search"}
      </button>

      <div style={{ marginTop: 12 }}>
        {results.length === 0 ? (
          <div>No results yet</div>
        ) : (
          results.map((r, i) => (
            <div key={i} style={{ padding: 8, borderBottom: "1px solid #eee" }}>
              <div style={{ fontSize: 12, color: "#666" }}>
                Score: {typeof r.score === "number" ? r.score.toFixed(3) : r.score} — PDF: {r.pdfId}
              </div>
              <div style={{ marginTop: 6 }}>{r.text}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
