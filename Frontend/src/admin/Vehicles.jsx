import axios from "axios";
import { useEffect, useState } from "react";

export default function Vehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [name, setName] = useState("");
  const [capacity, setCapacity] = useState("");
  const [available, setAvailable] = useState(true);
  const [image, setImage] = useState("");

  const loadVehicles = () => {
    axios
      .get("http://localhost:5000/api/admin/vehicles")
      .then(res => setVehicles(res.data));
  };

  useEffect(loadVehicles, []);

  const addVehicle = async () => {
    if (!name || !capacity || !image) {
      alert("Please fill all fields");
      return;
    }

    await axios.post("http://localhost:5000/api/admin/vehicle", {
      name,
      capacity,
      available,
      image
    });

    setName("");
    setCapacity("");
    setImage("");
    setAvailable(true);
    loadVehicles();
  };

  const deleteVehicle = async (id) => {
    await axios.delete(`http://localhost:5000/api/admin/vehicle/${id}`);
    loadVehicles();
  };

  return (
    <div>
      <h2>Vehicle Management</h2>

      {/* ADD VEHICLE FORM */}
      <div className="card">
        <input
          placeholder="Vehicle Name"
          value={name}
          onChange={e => setName(e.target.value)}
        />

        <input
          placeholder="Capacity (eg: 500kg)"
          value={capacity}
          onChange={e => setCapacity(e.target.value)}
        />

        <input
          placeholder="Image URL"
          value={image}
          onChange={e => setImage(e.target.value)}
        />

        <select
          value={available}
          onChange={e => setAvailable(e.target.value === "true")}
        >
          <option value="true">Available</option>
          <option value="false">Not Available</option>
        </select>

        <button onClick={addVehicle}>Add Vehicle</button>
      </div>

      {/* VEHICLE LIST */}
      <div className="vehicle-grid">
        {vehicles.map(v => (
          <div className="vehicle-card" key={v._id}>
            <img src={v.image} alt={v.name} />
            <h3>{v.name}</h3>
            <p>Capacity: {v.capacity}</p>
            <p>
              Status:{" "}
              <span className={v.available ? "green" : "red"}>
                {v.available ? "Available" : "Not Available"}
              </span>
            </p>
            <button className="delete" onClick={() => deleteVehicle(v._id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
