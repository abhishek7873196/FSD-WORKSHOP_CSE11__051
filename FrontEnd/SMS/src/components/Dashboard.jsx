import { useState, useEffect } from 'react';
import axios from 'axios';

const url = "http://localhost:3000/";

const Dashboard = ({ onLogout }) => {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  const fetchUsers = async () => {
    try {
      const response = await axios.get(`${url}user`);
      setUsers(response.data.userData);
    } catch (err) {
      setError("Could not load users");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div style={{ minHeight: "100vh", background: "#1a1a2e", color: "#fff", padding: "0" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "20px 40px",
          borderBottom: "1px solid #333",
        }}
      >
        <h2 style={{ margin: 0 }}>Dashboard</h2>
        <button
          onClick={onLogout}
          style={{
            background: "#e94560",
            color: "#fff",
            border: "none",
            padding: "10px 20px",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Logout
        </button>
      </div>

      <div style={{ display: "flex", justifyContent: "center", marginTop: "40px" }}>
        <div style={{ width: "90%", maxWidth: "700px" }}>
          {error && <p style={{ color: "#e94560", textAlign: "center" }}>{error}</p>}

          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              background: "#16213e",
              borderRadius: "8px",
              overflow: "hidden",
            }}
          >
            <thead>
              <tr style={{ background: "#0f3460" }}>
                <th style={{ padding: "12px", textAlign: "center" }}>ID</th>
                <th style={{ padding: "12px", textAlign: "center" }}>Name</th>
                <th style={{ padding: "12px", textAlign: "center" }}>Email</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} style={{ borderBottom: "1px solid #333" }}>
                  <td style={{ padding: "12px", textAlign: "center" }}>{u.id}</td>
                  <td style={{ padding: "12px", textAlign: "center" }}>{u.name}</td>
                  <td style={{ padding: "12px", textAlign: "center" }}>{u.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;