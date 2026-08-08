import { useState } from "react";
import { analyzeComplaint } from "../api/complaintApi";

function AIAssistant({ setComplaintData }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleFileChange = (event) => {
    const file = event.target.files[0];

    if (file) {
      setSelectedFile(file);
      setResult(null);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile) {
      alert("Please select a complaint document first.");
      return;
    }

    try {
      setLoading(true);

      const response = await analyzeComplaint(selectedFile);

      console.log("AI RESPONSE:", response);

      setResult(response);

      if (setComplaintData) {
        setComplaintData(response);
      }
    } catch (error) {
      console.error("Analysis failed:", error);
      alert("Analysis failed. Make sure FastAPI is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        background: "white",
        borderRadius: "18px",
        padding: "25px",
        border: "1px solid #E5E7EB",
        boxShadow: "0 8px 25px rgba(15, 23, 42, 0.06)",
      }}
    >
      <div style={{ marginBottom: "20px" }}>
        <h2 style={{ margin: 0 }}>
          🤖 AI Complaint Intake
        </h2>

        <p
          style={{
            color: "#64748B",
            marginTop: "8px",
          }}
        >
          Upload a complaint document and automatically
          extract important information.
        </p>
      </div>

      {/* Upload area */}
      <div
        style={{
          padding: "30px",
          border: "2px dashed #CBD5E1",
          borderRadius: "14px",
          textAlign: "center",
          background: "#F8FAFC",
        }}
      >
        <div style={{ fontSize: "42px" }}>
          📄
        </div>

        <h3>
          Upload Complaint Document
        </h3>

        <p style={{ color: "#64748B" }}>
          PDF • DOCX • TXT • EML
        </p>

        <input
          type="file"
          id="complaint-upload"
          hidden
          accept=".pdf,.docx,.txt,.eml"
          onChange={handleFileChange}
        />

        <label
          htmlFor="complaint-upload"
          style={{
            display: "inline-block",
            padding: "12px 22px",
            background: "#2563EB",
            color: "white",
            borderRadius: "9px",
            fontWeight: "600",
            cursor: "pointer",
          }}
        >
          Browse Files
        </label>

        {selectedFile && (
          <div
            style={{
              marginTop: "15px",
              color: "#2563EB",
              fontWeight: "600",
            }}
          >
            📄 {selectedFile.name}
          </div>
        )}

        {selectedFile && (
          <button
            onClick={handleAnalyze}
            disabled={loading}
            style={{
              marginTop: "15px",
              width: "100%",
              padding: "12px",
              border: "none",
              borderRadius: "9px",
              background: loading
                ? "#94A3B8"
                : "#16A34A",
              color: "white",
              fontWeight: "700",
              cursor: loading
                ? "not-allowed"
                : "pointer",
            }}
          >
            {loading
              ? "🤖 Analyzing..."
              : "Analyze Complaint"}
          </button>
        )}
      </div>

      {/* AI result */}
      {result && (
        <div
          style={{
            marginTop: "20px",
            padding: "18px",
            background: "#F8FAFC",
            borderRadius: "12px",
            border: "1px solid #E2E8F0",
          }}
        >
          <h3 style={{ color: "#15803D" }}>
            ✅ AI Analysis Complete
          </h3>

          <p>
            <strong>Customer:</strong>{" "}
            {result.customer || "Unknown"}
          </p>

          <p>
            <strong>Product:</strong>{" "}
            {result.product || "Unknown"}
          </p>

          <p>
            <strong>Batch:</strong>{" "}
            {result.batch || "Unknown"}
          </p>

          <p>
            <strong>Risk:</strong>{" "}
            {result.risk || "Medium"}
          </p>
        </div>
      )}

      {/* Status */}
      <div
        style={{
          marginTop: "20px",
          padding: "12px",
          background: "#F0FDF4",
          borderRadius: "10px",
          color: "#15803D",
          fontSize: "13px",
          fontWeight: "600",
        }}
      >
        ● AI System Ready
      </div>
    </div>
  );
}

export default AIAssistant;