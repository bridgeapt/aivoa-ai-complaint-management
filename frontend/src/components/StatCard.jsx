export default function StatCard({ title, value, icon, color }) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "16px",
        padding: "20px",
        display: "flex",
        alignItems: "center",
        gap: "15px",
        boxShadow: "0 10px 25px rgba(0,0,0,.08)",
      }}
    >
      <div
        style={{
          width: "60px",
          height: "60px",
          background: color,
          borderRadius: "14px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "#fff",
        }}
      >
        {icon}
      </div>

      <div>
        <p
          style={{
            margin: 0,
            color: "#6B7280",
            fontWeight: 600,
          }}
        >
          {title}
        </p>

        <h2 style={{ margin: "5px 0 0" }}>{value}</h2>
      </div>
    </div>
  );
}