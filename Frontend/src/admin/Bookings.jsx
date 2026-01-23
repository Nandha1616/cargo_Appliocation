import axios from "axios";
import { useEffect, useState } from "react";

export default function Bookings() {
  const [bookings, setBookings] = useState([]);

  const loadBookings = () => {
    axios.get("http://localhost:5000/api/admin/bookings")
      .then(res => setBookings(res.data));
  };

  useEffect(loadBookings, []);

  const updateStatus = async (id, status) => {
    await axios.put(`http://localhost:5000/api/admin/update-status/${id}`, {
      status,
      lastUpdate: new Date().toLocaleString()
    });
    loadBookings();
  };

  const deleteBooking = async (id) => {
    await axios.delete(`http://localhost:5000/api/booking/${id}`);
    loadBookings();
  };

  return (
    <div>
      <h2>Bookings</h2>
      {bookings.map(b => (
        <div className="card" key={b._id}>
          <p><b>ID:</b> {b._id}</p>
          <p><b>Status:</b> {b.status}</p>

          <select onChange={e => updateStatus(b._id, e.target.value)}>
            <option>Change Status</option>
            <option>Pickup Confirmed</option>
            <option>On the Way</option>
            <option>Delivered</option>
          </select>

          <button className="delete" onClick={() => deleteBooking(b._id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
