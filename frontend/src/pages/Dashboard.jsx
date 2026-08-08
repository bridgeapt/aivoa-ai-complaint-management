import MainLayout from "../layouts/MainLayout";
import StatCard from "../components/StatCard";

function Dashboard() {
  return (
    <MainLayout>
      <div style={{ marginBottom: "30px" }}>

        {/* Dashboard title */}
        <h1
          style={{
            margin: "0 0 25px",
            fontSize: "28px",
            color: "#0F172A",
            fontWeight: "800",
          }}
        >
          Dashboard
        </h1>

        {/* Stylish Header */}
        <div
          style={{
            padding: "28px 30px",
            borderRadius: "20px",
            background:
              "linear-gradient(135deg, #0F172A 0%, #1E3A8A 100%)",
            color: "white",
            boxShadow: "0 12px 30px rgba(15, 23, 42, 0.15)",
          }}
        >
          <h2
            style={{
              margin: 0,
              fontSize: "30px",
              fontWeight: "800",
              letterSpacing: "-0.02em",
            }}
          >
            AI-Powered Complaint Management
          </h2>

          <p
            style={{
              margin: "10px 0 0",
              color: "#CBD5E1",
              fontSize: "15px",
            }}
          >
            Monitor, analyze and manage customer complaints
            with intelligent automation.
          </p>
        </div>

        {/* Statistics */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "20px",
            marginTop: "30px",
            marginBottom: "30px",
          }}
        >
          <StatCard
            title="Total Complaints"
            value="184"
            color="#2563EB"
            icon="📄"
          />

          <StatCard
            title="Pending"
            value="31"
            color="#F59E0B"
            icon="⚠️"
          />

          <StatCard
            title="Resolved"
            value="153"
            color="#10B981"
            icon="✓"
          />

          <StatCard
            title="AI Accuracy"
            value="98.4%"
            color="#7C3AED"
            icon="🤖"
          />
        </div>

        {/* Main Dashboard Content */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.4fr 0.6fr",
            gap: "24px",
          }}
        >

          {/* AI Complaint Management */}
          <div
            style={{
              background: "white",
              borderRadius: "18px",
              padding: "28px",
              border: "1px solid #E2E8F0",
            }}
          >
            <h2 style={{ marginTop: 0 }}>
              AI Complaint Management
            </h2>

            <p
              style={{
                color: "#64748B",
                lineHeight: 1.7,
              }}
            >
              Upload complaint documents, automatically extract
              complaint information, assess risk and manage
              customer complaints from one place.
            </p>

            <div
              style={{
                display: "flex",
                gap: "12px",
                marginTop: "22px",
                flexWrap: "wrap",
              }}
            >
              <div className="dashboard-feature">
                📄 Document Extraction
              </div>

              <div className="dashboard-feature">
                🤖 AI Analysis
              </div>

              <div className="dashboard-feature">
                ⚠️ Risk Detection
              </div>

              <div className="dashboard-feature">
                💾 Complaint Database
              </div>
            </div>
          </div>

          {/* AI Copilot */}
          <div
            style={{
              background: "#111827",
              color: "white",
              borderRadius: "18px",
              padding: "28px",
            }}
          >
            <div style={{ fontSize: "32px" }}>
              🤖
            </div>

            <h2>AI Copilot</h2>

            <p
              style={{
                color: "#CBD5E1",
                lineHeight: 1.6,
              }}
            >
              Intelligent assistance for complaint
              investigation and analysis.
            </p>

            <div
              style={{
                marginTop: "20px",
                padding: "12px",
                background: "#1F2937",
                borderRadius: "10px",
                color: "#86EFAC",
                fontSize: "14px",
              }}
            >
              ● Ready for analysis
            </div>
          </div>

        </div>
      </div>
    </MainLayout>
  );
}

export default Dashboard;