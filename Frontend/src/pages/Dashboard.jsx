import { useNavigate } from "react-router-dom";
// import "./Dashboard.css";

export default function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        <div>
          <h2>Dashboard</h2>
          <p className="welcome-text">
            Welcome back, <span>{user?.shopName}</span>
          </p>
        </div>

        <button
          className="logout-btn"
          onClick={() => {
            localStorage.clear();
            navigate("/login");
          }}
        >
          Logout
        </button>
      </header>

      {/* Main Content */}
      <div className="dashboard-content">
        <div className="action-card" onClick={() => navigate("/book")}>
          <div className="icon">📦</div>
          <h3>Book Cargo</h3>
          <p>Create a new cargo booking quickly and easily</p>
        </div>

        <div className="action-card" onClick={() => navigate("/track")}>
          <div className="icon">🚚</div>
          <h3>Track Cargo</h3>
          <p>Track your shipment status in real time</p>
        </div>
      </div>

      {/* Footer */}
      <footer className="dashboard-footer">
        © 2026 Cargo Management System. All rights reserved.
      </footer>
    </div>
  );
}
