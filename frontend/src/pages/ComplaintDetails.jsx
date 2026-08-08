import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import MainLayout from "../layouts/MainLayout";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
});

function ComplaintDetails() {
  const { id } = useParams();

  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchComplaint = async () => {
      try {
        const response = await API.get(`/complaints/${id}`);

        setComplaint(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchComplaint();
  }, [id]);

  if (loading) {
    return (
      <MainLayout>
        <h2>Loading complaint...</h2>
      </MainLayout>
    );
  }

  if (!complaint) {
    return (
      <MainLayout>
        <h2>Complaint not found</h2>

        <Link to="/complaints">
          ← Back to Complaints
        </Link>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div style={{ maxWidth: "1000px" }}>

        <Link
          to="/complaints"
          style={{
            textDecoration: "none",
            color: "#2563EB",
            fontWeight: "600",
          }}
        >
          ← Back to Complaints
        </Link>

        <div
          style={{
            marginTop: "20px",
            background: "white",
            padding: "30px",
            borderRadius: "16px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.06)",
          }}
        >

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "25px",
            }}
          >
            <div>
              <h1 style={{ margin: 0 }}>
                Complaint #{complaint.id}
              </h1>

              <p style={{ color: "#6B7280" }}>
                Complete complaint details
              </p>
            </div>

            <span
              style={{
                padding: "8px 14px",
                borderRadius: "8px",
                background: "#FEE2E2",
                color: "#DC2626",
                fontWeight: "600",
              }}
            >
              {complaint.risk || "Medium"} Risk
            </span>
          </div>

          <hr />

          <h3>Customer & Product</h3>

          <p>
            <strong>Customer:</strong>{" "}
            {complaint.customer || "Unknown"}
          </p>

          <p>
            <strong>Source:</strong>{" "}
            {complaint.source || "Unknown"}
          </p>

          <p>
            <strong>Product:</strong>{" "}
            {complaint.product || "Unknown"}
          </p>

          <p>
            <strong>Strength / Grade:</strong>{" "}
            {complaint.strength || "Unknown"}
          </p>

          <p>
            <strong>Batch / Lot:</strong>{" "}
            {complaint.batch || "Unknown"}
          </p>

          <h3>Dates & Quantity</h3>

          <p>
            <strong>Manufacturing Date:</strong>{" "}
            {complaint.manufacturing_date || "—"}
          </p>

          <p>
            <strong>Expiry Date:</strong>{" "}
            {complaint.expiry_date || "—"}
          </p>

          <p>
            <strong>Quantity Affected:</strong>{" "}
            {complaint.quantity || "—"}
          </p>

          <h3>Complaint</h3>

          <p>
            <strong>Type:</strong>{" "}
            {complaint.complaint_type || "—"}
          </p>

          <p>
            <strong>Complaint Date:</strong>{" "}
            {complaint.complaint_date || "—"}
          </p>

          <p>
            <strong>Severity:</strong>{" "}
            {complaint.severity || "Medium"}
          </p>

          <p>
            <strong>Priority:</strong>{" "}
            {complaint.priority || "Medium"}
          </p>

          <h3>Description</h3>

          <div
            style={{
              background: "#F8FAFC",
              padding: "20px",
              borderRadius: "10px",
              whiteSpace: "pre-wrap",
              lineHeight: "1.6",
            }}
          >
            {complaint.description || "No description available."}
          </div>

          <h3>AI Assessment</h3>

          <p>
            <strong>Root Cause:</strong>{" "}
            {complaint.root_cause || "—"}
          </p>

          <p>
            <strong>CAPA:</strong>{" "}
            {complaint.capa || "—"}
          </p>

        </div>
      </div>
    </MainLayout>
  );
}

export default ComplaintDetails;