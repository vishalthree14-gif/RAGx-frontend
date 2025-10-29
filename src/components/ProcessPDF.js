// src/components/ProcessPDF.js
import React, { useState } from "react";
import API from "../api";

export default function ProcessPDF({ pdfId }) {
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const handleProcess = async () => {
    if (!pdfId) return alert("Upload a PDF first");
    setLoading(true);
    setMsg("");

    try {
      const res = await API.post(`/pdf/process/${pdfId}`);
      setMsg(`Processed: ${res.data.chunks} chunks, uploaded: ${res.data.uploaded ?? "?"}`);
    } catch (e) {
      console.error(e);
      setMsg("Processing failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ border: "1px solid #ddd", padding: 12, marginBottom: 12 }}>
      <h3>Process PDF (embed & index)</h3>
      <div>Uploaded file id: <strong>{pdfId ?? "—"}</strong></div>
      <button onClick={handleProcess} disabled={!pdfId || loading} style={{ marginTop: 8 }}>
        {loading ? "Processing…" : "Process"}
      </button>
      <div style={{ marginTop: 8 }}>{msg}</div>
    </div>
  );
}
