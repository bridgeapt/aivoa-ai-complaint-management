import { useEffect, useState } from "react";

function Complaints() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/complaints")
      .then((response) => response.json())
      .then((data) => {
        setComplaints(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, []);

  return (
    <div
      style={{
        padding: "40px",
        background: "#F8FAFC",
        minHeight: "100vh",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "30px",
        }}
      >
        <div>
          <h1 style={{ margin: 0, fontSize: "30px" }}>
            Complaint Management
          </h1>

          <p
            style={{
              marginTop: "8px",
              color: "#64748B",
            }}
          >
            Review AI-analyzed customer complaints and risk information.
          </p>
        </div>

        <div
          style={{
            background: "#EFF6FF",
            color: "#2563EB",
            padding: "12px 18px",
            borderRadius: "12px",
            fontWeight: "600",
          }}
        >
          {complaints.length} Complaints
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div
          style={{
            background: "white",
            padding: "40px",
            borderRadius: "18px",
            textAlign: "center",
          }}
        >
          Loading complaints...
        </div>
      )}

      {/* Empty */}
      {!loading && complaints.length === 0 && (
        <div
          style={{
            background: "white",
            padding: "50px",
            borderRadius: "18px",
            textAlign: "center",
            border: "1px solid #E2E8F0",
          }}
        >
          <div style={{ fontSize: "48px" }}>📄</div>

          <h2>No complaints yet</h2>

          <p style={{ color: "#64748B" }}>
            Upload and analyze a complaint document to create
            your first complaint record.
          </p>
        </div>
      )}

      {/* Complaints */}
      {!loading &&
        complaints.map((complaint) => (
          <div
            key={complaint.id}
            style={{
              background: "white",
              borderRadius: "18px",
              padding: "26px",
              marginBottom: "18px",
              border: "1px solid #E2E8F0",
              boxShadow: "0 4px 14px rgba(15, 23, 42, 0.04)",
            }}
          >
            {/* Top row */}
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
                    fontSize: "13px",
                    color: "#64748B",
                    marginBottom: "6px",
                  }}
                >
                  Complaint #{complaint.id}
                </div>

                <h2
                  style={{
                    margin: 0,
                    fontSize: "21px",
                  }}
                >
                  {complaint.customer || "Unknown Customer"}
                </h2>

                <p
                  style={{
                    marginTop: "6px",
                    color: "#64748B",
                  }}
                >
                  {complaint.product || "Unknown Product"}
                </p>
              </div>

              <div
                style={{
                  background:
                    complaint.risk === "High"
                      ? "#FEF2F2"
                      : "#F0FDF4",
                  color:
                    complaint.risk === "High"
                      ? "#DC2626"
                      : "#15803D",
                  padding: "8px 14px",
                  borderRadius: "999px",
                  fontWeight: "700",
                  fontSize: "13px",
                }}
              >
                {complaint.risk || "Medium"} Risk
              </div>
            </div>

            {/* Details */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: "16px",
                marginTop: "22px",
                paddingTop: "20px",
                borderTop: "1px solid #E2E8F0",
              }}
            >
              <div>
                <small style={{ color: "#64748B" }}>
                  Batch
                </small>

                <div style={{ fontWeight: "600", marginTop: "5px" }}>
                  {complaint.batch || "—"}
                </div>
              </div>

              <div>
                <small style={{ color: "#64748B" }}>
                  Complaint Type
                </small>

                <div style={{ fontWeight: "600", marginTop: "5px" }}>
                  {complaint.complaint_type ||
                    complaint.type ||
                    "—"}
                </div>
              </div>

              <div>
                <small style={{ color: "#64748B" }}>
                  Severity
                </small>

                <div
                  style={{
                    fontWeight: "700",
                    marginTop: "5px",
                    color:
                      complaint.severity === "High"
                        ? "#DC2626"
                        : "#334155",
                  }}
                >
                  {complaint.severity || "—"}
                </div>
              </div>

              <div>
                <small style={{ color: "#64748B" }}>
                  Priority
                </small>

                <div
                  style={{
                    fontWeight: "700",
                    marginTop: "5px",
                    color:
                      complaint.priority === "High"
                        ? "#DC2626"
                        : "#334155",
                  }}
                >
                  {complaint.priority || "—"}
                </div>
              </div>
            </div>
          </div>
        ))}
    </div>
  );
}

export default Complaints;