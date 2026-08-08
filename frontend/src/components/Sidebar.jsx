import { NavLink } from "react-router-dom";

function Sidebar() {
  const linkStyle = ({ isActive }) => ({
    display: "block",
    marginBottom: "12px",
    padding: "12px 14px",
    borderRadius: "10px",
    color: "white",
    textDecoration: "none",
    background: isActive ? "#1F2937" : "transparent",
    fontWeight: isActive ? "600" : "400",
    transition: "0.2s",
  });

  return (
    <aside
      style={{
        width: "250px",
        background: "#111827",
        color: "white",
        minHeight: "100vh",
        padding: "25px 18px",
        boxSizing: "border-box",
      }}
    >
      <h2 style={{ margin: "0 0 40px 10px" }}>
        AIVOA
      </h2>

      <NavLink to="/" style={linkStyle}>
        🏠 Dashboard
      </NavLink>

      <NavLink to="/complaints" style={linkStyle}>
        📄 Complaints
      </NavLink>

      <NavLink to="/upload" style={linkStyle}>
        📤 Upload
      </NavLink>

      <NavLink to="/copilot" style={linkStyle}>
        🤖 AI Copilot
      </NavLink>

      <NavLink to="/settings" style={linkStyle}>
        ⚙ Settings
      </NavLink>
    </aside>
  );
}

export default Sidebar;