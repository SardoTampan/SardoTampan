import React, { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // Ambil data dari API JSONPlaceholder
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error("Error fetching data:", err));
  }, []);

  return (
    <div style={{ padding: "30px", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ textAlign: "center", color: "#333" }}>
        Data Lengkap Pengguna (JSONPlaceholder)
      </h1>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "20px",
        }}
      >
        <thead>
          <tr style={{ backgroundColor: "#4CAF50", color: "white" }}>
            <th style={{ border: "1px solid #ddd", padding: "10px" }}>ID</th>
            <th style={{ border: "1px solid #ddd", padding: "10px" }}>Nama</th>
            <th style={{ border: "1px solid #ddd", padding: "10px" }}>Username</th>
            <th style={{ border: "1px solid #ddd", padding: "10px" }}>Email</th>
            <th style={{ border: "1px solid #ddd", padding: "10px" }}>Alamat</th>
            <th style={{ border: "1px solid #ddd", padding: "10px" }}>Telepon</th>
            <th style={{ border: "1px solid #ddd", padding: "10px" }}>Website</th>
            <th style={{ border: "1px solid #ddd", padding: "10px" }}>Perusahaan</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td style={{ border: "1px solid #ddd", padding: "8px", textAlign: "center" }}>
                {user.id}
              </td>
              <td style={{ border: "1px solid #ddd", padding: "8px" }}>{user.name}</td>
              <td style={{ border: "1px solid #ddd", padding: "8px" }}>{user.username}</td>
              <td style={{ border: "1px solid #ddd", padding: "8px" }}>{user.email}</td>
              <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                {user.address.street}, {user.address.suite}, {user.address.city},{" "}
                {user.address.zipcode}
              </td>
              <td style={{ border: "1px solid #ddd", padding: "8px" }}>{user.phone}</td>
              <td style={{ border: "1px solid #ddd", padding: "8px" }}>{user.website}</td>
              <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                {user.company.name} – {user.company.catchPhrase}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
