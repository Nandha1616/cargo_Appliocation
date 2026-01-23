export default function Sidebar({ setPage }) {
  return (
    <aside className="sidebar">
      <h2 className="logo">Cargo Admin</h2>

      <button className="nav-btn" onClick={() => setPage("bookings")}>
        📦 Bookings
      </button>

      <button className="nav-btn" onClick={() => setPage("users")}>
        👤 Users
      </button>

      <button className="nav-btn" onClick={() => setPage("vehicles")}>
        🚚 Vehicles
      </button>
    </aside>
  );
}
