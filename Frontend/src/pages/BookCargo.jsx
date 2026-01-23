import axios from "axios";
import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Polyline } from "react-leaflet";
import { useNavigate } from "react-router-dom";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

/* FIX leaflet marker icons */
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

export default function BookCargo() {
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");

  const [pickupSuggestions, setPickupSuggestions] = useState([]);
  const [dropSuggestions, setDropSuggestions] = useState([]);

  const [pickupPos, setPickupPos] = useState(null);
  const [dropPos, setDropPos] = useState(null);

  const [vehicle, setVehicle] = useState("");
  const [vehicles, setVehicles] = useState([]); // <-- dynamic vehicles

  const [distance, setDistance] = useState(0);
  const [amount, setAmount] = useState(0);
  const [bookingId, setBookingId] = useState("");

  const navigate = useNavigate();

  /* Fetch vehicles from backend */
  const loadVehicles = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/admin/vehicles");
      setVehicles(res.data); // expect [{name: "Suzuki Van", rate: 15}, ...]
    } catch (err) {
      console.error("Failed to load vehicles", err);
    }
  };

  useEffect(() => {
    loadVehicles();
  }, []);

  /* FREE autocomplete search */
  const searchPlace = async (query, setSuggestions) => {
    if (query.length < 3) {
      setSuggestions([]);
      return;
    }

    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${query}&limit=5`
    );
    const data = await res.json();
    setSuggestions(data);
  };

  const geocode = async (place) => {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${place}&limit=1`
    );
    const data = await res.json();
    return {
      lat: parseFloat(data[0].lat),
      lng: parseFloat(data[0].lon),
    };
  };

  const calcDistance = (a, b) => {
    const R = 6371;
    const dLat = ((b.lat - a.lat) * Math.PI) / 180;
    const dLon = ((b.lng - a.lng) * Math.PI) / 180;

    const x =
      Math.sin(dLat / 2) ** 2 +
      Math.cos((a.lat * Math.PI) / 180) *
        Math.cos((b.lat * Math.PI) / 180) *
        Math.sin(dLon / 2) ** 2;

    return R * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
  };

  const calculate = async () => {
    const p1 = await geocode(pickup);
    const p2 = await geocode(drop);

    setPickupPos(p1);
    setDropPos(p2);

    const km = calcDistance(p1, p2);
    setDistance(km.toFixed(2));

    if (vehicle) {
      const selectedVehicle = vehicles.find((v) => v.name === vehicle);
      setAmount(Math.round(km * (selectedVehicle?.rate || 0)));
    }
  };

  useEffect(() => {
    if (pickup && drop && vehicle) {
      calculate();
    }
  }, [pickup, drop, vehicle]);

  const bookCargo = async () => {
    if (!pickup || !drop || !vehicle) {
      alert("Fill all fields");
      return;
    }

    const res = await axios.post("http://localhost:5000/api/booking/book", {
      pickup,
      drop,
      vehicle,
      distance,
      amount,
    });

    setBookingId(res.data._id);
    alert("Cargo booked successfully");
  };

  return (
    <div className="cargo-container">
      <div className="cargo-card">
        <h2>🚚 Book Cargo </h2>

        {/* PICKUP AUTOCOMPLETE */}
        <div className="autocomplete">
          <input
            placeholder="Pickup Location"
            value={pickup}
            onChange={(e) => {
              setPickup(e.target.value);
              searchPlace(e.target.value, setPickupSuggestions);
            }}
          />
          {pickupSuggestions.length > 0 && (
            <ul className="suggestions">
              {pickupSuggestions.map((p) => (
                <li
                  key={p.place_id}
                  onClick={() => {
                    setPickup(p.display_name);
                    setPickupSuggestions([]);
                  }}
                >
                  {p.display_name}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* DROP AUTOCOMPLETE */}
        <div className="autocomplete">
          <input
            placeholder="Drop Location"
            value={drop}
            onChange={(e) => {
              setDrop(e.target.value);
              searchPlace(e.target.value, setDropSuggestions);
            }}
          />
          {dropSuggestions.length > 0 && (
            <ul className="suggestions">
              {dropSuggestions.map((p) => (
                <li
                  key={p.place_id}
                  onClick={() => {
                    setDrop(p.display_name);
                    setDropSuggestions([]);
                  }}
                >
                  {p.display_name}
                </li>
              ))}
            </ul>
          )}
        </div>

        <select onChange={(e) => setVehicle(e.target.value)}>
          <option value="">Select Vehicle</option>
          {vehicles.map((v) => (
            <option key={v.name} value={v.name}>
              {v.name}
            </option>
          ))}
        </select>

        {distance > 0 && (
          <div className="price-box">
            <p>
              📍 Distance: <b>{distance} km</b>
            </p>
            <p>
              💰 Amount: <b>₹{amount}</b>
            </p>
          </div>
        )}

        <button onClick={bookCargo}>Book Now</button>

        {bookingId && (
          <div className="success-box">
            <p>
              <b>Booking ID:</b> {bookingId}
            </p>
            <button onClick={() => navigate(`/track/${bookingId}`)}>
              Track Cargo
            </button>
          </div>
        )}
      </div>

      <div className="map-box">
        {pickupPos && dropPos && (
          <MapContainer
            center={pickupPos}
            zoom={7}
            style={{ height: "400px", width: "100%" }}
          >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <Marker position={pickupPos} />
            <Marker position={dropPos} />
            <Polyline positions={[pickupPos, dropPos]} />
          </MapContainer>
        )}
      </div>
    </div>
  );
}
