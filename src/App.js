// src/App.js
import React, { useState } from "react";
import UploadPDF from "./components/UploadPDF";
import ProcessPDF from "./components/ProcessPDF";
import QueryBox from "./components/QueryBox";
import "./index.css";

function App() {
  const [pdfId, setPdfId] = useState(null);

  return (
    <div style={{ maxWidth: 900, margin: "24px auto", fontFamily: "Arial, sans-serif" }}>
      <h1>RAG Frontend</h1>
      <UploadPDF onUploaded={setPdfId} />
      <ProcessPDF pdfId={pdfId} />
      <hr style={{ margin: "20px 0" }} />
      <QueryBox />
    </div>
  );
}

export default App;
