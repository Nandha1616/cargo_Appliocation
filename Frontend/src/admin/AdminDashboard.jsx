import { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import Footer from "./Footer";
import Users from "./Users";
import Vehicles from "./Vehicles";
import Bookings from "./Bookings";
import "./admin.css";

export default function AdminDashboard() {
  const [page, setPage] = useState("bookings");

  const renderPage = () => {
    if (page === "users") return <Users />;
    if (page === "vehicles") return <Vehicles />;
    return <Bookings />;
  };

  return (
    <div className="admin-layout">
      <Sidebar setPage={setPage} />
      <div className="admin-main">
        <Header />
        <div className="admin-content">{renderPage()}</div>
        <Footer />
      </div>
    </div>
  );
}
