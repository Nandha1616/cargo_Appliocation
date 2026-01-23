import axios from "axios";
import { useEffect, useState } from "react";

export default function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/admin/users")
      .then((res) => setUsers(res.data));
  }, []);

  return (
    <div>
      <h2>Users</h2>
      <table border={1} cellPadding={10} cellSpacing={0}>
        <tr>
          <th>shopName</th>
          <th>ownerName</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Password</th>

        </tr>
        {users.map((u) => (
          <tr key={u._id}>
            <td>{u.shopName}</td>
            <td>{u.ownerName}</td>
            <td>{u.email}</td>

            <td>{u.phone}</td>

            <td>{u.password}</td>
          </tr>
        ))}
      </table>
    </div>
  );
}
