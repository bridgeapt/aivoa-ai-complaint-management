import { useState } from "react";

function Upload() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const analyzeComplaint = async () => {
    if (!file) {
      alert("Please select a complaint document first.");
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch(
        "http://127.0.0.1:8000/api/analyze",
        {
          method: "POST",
          body: formData,
        }
      );

      if (!response.ok) {
        throw new Error("Analysis failed");
      }

      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error(error);
      alert("Failed to analyze complaint.");
    } finally {
      setLoading(false);
    }
  };

  const saveComplaint = async () => {
    if (!result) return;

    setSaving(true);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/complaints",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(result),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to save complaint");
      }

      const data = await response.json();

      alert(
        `Complaint saved successfully! ID: ${
          data.complaint_id || data.id || "saved"
        }`
      );
    } catch (error) {
      console.error(error);
      alert("Failed to save complaint.");
    } finally {
      setSaving(false);
    }
  };

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];

    if (!selectedFile) return;

    setFile(selectedFile);
    setResult(null);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F8FAFC",
        padding: "36px 40px",
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: "30px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <div>
            <div
              style={{
                color: "#2563EB",
                fontSize: "13px",
                fontWeight: "700",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                marginBottom: "8px",
              }}
            >
              AI Intake Center
            </div>

            <h1
              style={{
                margin: 0,
                fontSize: "30px",
                color: "#0F172A",
              }}
            >
              Analyze a Complaint
            </h1>

            <p
              style={{
                color: "#64748B",
                marginTop: "8px",
                fontSize: "15px",
              }}
            >
              Upload a customer complaint and let AI extract,
              analyze and assess the case.
            </p>
          </div>

          <div
            style={{
              background: "#ECFDF5",
              color: "#15803D",
              padding: "10px 16px",
              borderRadius: "999px",
              fontSize: "13px",
              fontWeight: "700",
            }}
          >
            ● AI System Online
          </div>
        </div>
      </div>

      {/* Main layout */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: result
            ? "0.85fr 1.15fr"
            : "1fr",
          gap: "24px",
          alignItems: "start",
        }}
      >
        {/* Upload panel */}
        <div
          style={{
            background: "white",
            border: "1px solid #E2E8F0",
            borderRadius: "20px",
            padding: "32px",
            boxShadow: "0 8px 25px rgba(15, 23, 42, 0.04)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginBottom: "22px",
            }}
          >
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "12px",
                background: "#EFF6FF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "22px",
              }}
            >
              📄
            </div>

            <div>
              <h2 style={{ margin: 0, fontSize: "19px" }}>
                Complaint Document
              </h2>

              <p
                style={{
                  margin: "4px 0 0",
                  color: "#64748B",
                  fontSize: "13px",
                }}
              >
                Upload a document for AI processing
              </p>
            </div>
          </div>

          {/* Upload area */}
          <label
            style={{
              display: "block",
              border: "2px dashed #CBD5E1",
              borderRadius: "16px",
              padding: "42px 20px",
              textAlign: "center",
              cursor: "pointer",
              background: "#FAFBFC",
            }}
          >
            <input
              type="file"
              accept=".pdf,.docx,.txt,.eml"
              onChange={handleFileChange}
              style={{ display: "none" }}
            />

            <div style={{ fontSize: "42px", marginBottom: "12px" }}>
              ☁️
            </div>

            <div
              style={{
                fontSize: "16px",
                fontWeight: "700",
                color: "#0F172A",
              }}
            >
              {file ? "Document selected" : "Drop your complaint here"}
            </div>

            <div
              style={{
                marginTop: "7px",
                color: "#64748B",
                fontSize: "13px",
              }}
            >
              or click to browse files
            </div>

            <div
              style={{
                marginTop: "18px",
                color: "#2563EB",
                fontWeight: "700",
                fontSize: "14px",
              }}
            >
              Browse Files
            </div>
          </label>

          {/* Selected file */}
          {file && (
            <div
              style={{
                marginTop: "18px",
                padding: "14px",
                background: "#F8FAFC",
                border: "1px solid #E2E8F0",
                borderRadius: "12px",
                display: "flex",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <span style={{ fontSize: "22px" }}>📎</span>

              <div style={{ minWidth: 0 }}>
                <div
                  style={{
                    fontWeight: "600",
                    color: "#0F172A",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {file.name}
                </div>

                <div
                  style={{
                    color: "#64748B",
                    fontSize: "12px",
                    marginTop: "3px",
                  }}
                >
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </div>
              </div>
            </div>
          )}

          {/* Analyze button */}
          <button
            onClick={analyzeComplaint}
            disabled={!file || loading}
            style={{
              width: "100%",
              marginTop: "20px",
              padding: "14px",
              border: "none",
              borderRadius: "12px",
              background:
                !file || loading ? "#94A3B8" : "#2563EB",
              color: "white",
              fontWeight: "700",
              fontSize: "15px",
              cursor:
                !file || loading ? "not-allowed" : "pointer",
            }}
          >
            {loading
              ? "⏳ AI is analyzing..."
              : "🤖 Analyze Complaint"}
          </button>

          <div
            style={{
              marginTop: "16px",
              textAlign: "center",
              color: "#94A3B8",
              fontSize: "12px",
            }}
          >
            Supported: PDF • DOCX • TXT • EML
          </div>
        </div>

        {/* Results */}
        {result && (
          <div
            style={{
              background: "white",
              border: "1px solid #E2E8F0",
              borderRadius: "20px",
              padding: "32px",
              boxShadow: "0 8px 25px rgba(15, 23, 42, 0.04)",
            }}
          >
            {/* Result header */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "24px",
              }}
            >
              <div>
                <div
                  style={{
                    color: "#7C3AED",
                    fontSize: "12px",
                    fontWeight: "700",
                    textTransform: "uppercase",
                  }}
                >
                  AI Extraction
                </div>

                <h2
                  style={{
                    margin: "5px 0 0",
                    fontSize: "21px",
                  }}
                >
                  Analysis Complete
                </h2>
              </div>

              <div
                style={{
                  background: "#ECFDF5",
                  color: "#15803D",
                  padding: "8px 12px",
                  borderRadius: "999px",
                  fontSize: "12px",
                  fontWeight: "700",
                }}
              >
                ✓ Extracted
              </div>
            </div>

            {/* Information grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "14px",
              }}
            >
              <InfoCard
                label="Customer"
                value={result.customer}
              />

              <InfoCard
                label="Product"
                value={result.product}
              />

              <InfoCard
                label="Strength"
                value={result.strength}
              />

              <InfoCard
                label="Batch"
                value={result.batch}
              />

              <InfoCard
                label="Complaint Type"
                value={result.type}
              />

              <InfoCard
                label="Severity"
                value={result.severity}
                highlight={result.severity === "High"}
              />

              <InfoCard
                label="Priority"
                value={result.priority}
                highlight={result.priority === "High"}
              />

              <InfoCard
                label="Risk"
                value={result.risk}
                highlight={result.risk === "High"}
              />
            </div>

            {/* Description */}
            <div
              style={{
                marginTop: "18px",
                padding: "18px",
                background: "#F8FAFC",
                borderRadius: "14px",
              }}
            >
              <div
                style={{
                  color: "#64748B",
                  fontSize: "12px",
                  fontWeight: "700",
                  marginBottom: "8px",
                }}
              >
                EXTRACTED DESCRIPTION
              </div>

              <div
                style={{
                  color: "#334155",
                  fontSize: "14px",
                  lineHeight: "1.6",
                  maxHeight: "180px",
                  overflowY: "auto",
                }}
              >
                {result.description || "No description detected."}
              </div>
            </div>

            {/* Save */}
            <button
              onClick={saveComplaint}
              disabled={saving}
              style={{
                width: "100%",
                marginTop: "20px",
                padding: "14px",
                border: "none",
                borderRadius: "12px",
                background: saving ? "#86EFAC" : "#16A34A",
                color: "white",
                fontWeight: "700",
                fontSize: "15px",
                cursor: saving ? "not-allowed" : "pointer",
              }}
            >
              {saving
                ? "Saving Complaint..."
                : "💾 Save Complaint"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function InfoCard({ label, value, highlight }) {
  return (
    <div
      style={{
        padding: "15px",
        background: "#F8FAFC",
        borderRadius: "12px",
        border: "1px solid #E2E8F0",
      }}
    >
      <div
        style={{
          color: "#64748B",
          fontSize: "11px",
          fontWeight: "700",
          textTransform: "uppercase",
          marginBottom: "6px",
        }}
      >
        {label}
      </div>

      <div
        style={{
          color: highlight ? "#DC2626" : "#0F172A",
          fontWeight: "700",
          fontSize: "14px",
        }}
      >
        {value || "Not detected"}
      </div>
    </div>
  );
}

export default Upload;