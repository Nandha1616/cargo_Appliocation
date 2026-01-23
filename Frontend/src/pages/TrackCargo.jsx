import axios from "axios";
import { useEffect, useState } from "react";
// import "./TrackCargo.css";

const steps = [
  "Order Confirmed",
  "Vehicle Assigned",
  "On the Way",
  "Near Destination",
  "Delivered",
];

export default function TrackCargo() {
  const [bookingId, setBookingId] = useState("");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  const track = async () => {
    if (!bookingId) {
      setError("Please enter Booking ID");
      return;
    }

    try {
      const res = await axios.get(
        `http://localhost:5000/api/booking/track/${bookingId}`
      );
      setData(res.data);
      setError("");
    } catch (err) {
      setError("Invalid Booking ID or Server Error");
      setData(null);
    }
  };

  /* Auto refresh every 10 seconds */
  useEffect(() => {
    if (!bookingId) return;

    const interval = setInterval(track, 10000);
    return () => clearInterval(interval);
  }, [bookingId]);

  const currentStepIndex = data
    ? steps.indexOf(data.status)
    : -1;

  return (
    <div className="track-container">
      <div className="track-card">
        <h2>📦 Track Cargo</h2>

        <div className="track-input">
          <input
            placeholder="Enter Booking ID"
            value={bookingId}
            onChange={(e) => setBookingId(e.target.value)}
          />
          <button onClick={track}>Track</button>
        </div>

        {error && <p className="error">{error}</p>}

        {data && (
          <>
            <div className="status-box">
              <h3>Status: <span>{data.status}</span></h3>
              <p>Last Update: {data.lastUpdate}</p>
            </div>

            {/* Progress Bar */}
            <div className="progress-bar">
              {steps.map((step, index) => (
                <div
                  key={step}
                  className={`progress-step ${
                    index <= currentStepIndex ? "active" : ""
                  }`}
                >
                  {step}
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
