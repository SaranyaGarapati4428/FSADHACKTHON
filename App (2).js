import "./App.css";
import React, { useState, useEffect } from "react";

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    setTimeout(() => setShowSplash(false), 2000);
  }, []);

  if (showSplash) {
    return (
      <div className="fade" style={{ display: "flex", height: "100vh", justifyContent: "center", alignItems: "center" }}>
        <h1>Your Certificate Management System</h1>
      </div>
    );
  }

  return loggedIn ? (
    <Dashboard onLogout={() => setLoggedIn(false)} />
  ) : (
    <Login onLogin={() => setLoggedIn(true)} />
  );
}

/* LOGIN */
function Login({ onLogin }) {
  return (
    <div style={{ display: "flex", height: "100vh", justifyContent: "center", alignItems: "center" }}>
      <div className="card fade">
        <h1>Certificate Management System</h1>
        <input placeholder="Username" /><br /><br />
        <input placeholder="Password" type="password" /><br /><br />
        <button className="premium-btn" onClick={onLogin}>Login</button>
      </div>
    </div>
  );
}

/* DASHBOARD */
function Dashboard({ onLogout }) {
  const [tab, setTab] = useState("dashboard");

  const [data, setData] = useState([
    { id: "1", name: "Rahul Sharma", course: "Java", date: "2024", certId: "C101" },
    { id: "2", name: "Priya Singh", course: "Python", date: "2023", certId: "C102" },
  ]);

  const [form, setForm] = useState({});
  const [search, setSearch] = useState("");
  const [verify, setVerify] = useState("");
  const [result, setResult] = useState("");

  const generateId = () => "C" + (100 + data.length + 1);

  const add = () => {
    const newItem = { ...form, certId: generateId() };
    setData([...data, newItem]);
    setTab("view");
  };

  const del = (id) => {
    setData(data.filter((d) => d.id !== id));
  };

  const check = () => {
    const found = data.find((d) => d.certId === verify);
    setResult(found ? "✅ Valid Certificate" : "❌ Invalid Certificate");
  };

  const filtered = data.filter(
    (d) =>
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.course.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ display: "flex" }}>

      {/* SIDEBAR */}
      <div className="sidebar">
        <h2>CMS</h2>
        <button className="side-btn" onClick={() => setTab("dashboard")}>Dashboard</button>
        <button className="side-btn" onClick={() => setTab("add")}>Add</button>
        <button className="side-btn" onClick={() => setTab("view")}>View</button>
        <button className="side-btn" onClick={() => setTab("verify")}>Verify</button>
        <button className="side-btn" onClick={onLogout}>Logout</button>
      </div>

      {/* MAIN */}
      <div className="main">

        {tab === "dashboard" && (
          <div className="fade">
            <h1>Dashboard</h1>
          </div>
        )}

        {tab === "add" && (
          <div className="card fade">
            <h2>Add Certificate</h2>
            <input placeholder="ID" onChange={(e) => setForm({ ...form, id: e.target.value })} /><br /><br />
            <input placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} /><br /><br />
            <input placeholder="Course" onChange={(e) => setForm({ ...form, course: e.target.value })} /><br /><br />
            <input placeholder="Year" onChange={(e) => setForm({ ...form, date: e.target.value })} /><br /><br />
            <button className="premium-btn" onClick={add}>Add</button>
          </div>
        )}

        {tab === "view" && (
          <div className="card fade">
            <h2>View Certificates</h2>
            <input placeholder="Search..." onChange={(e) => setSearch(e.target.value)} />

            <table>
              <tbody>
                {filtered.map((d) => (
                  <tr key={d.id}>
                    <td>{d.name}</td>
                    <td>{d.course}</td>
                    <td><span className="badge">{d.date >= 2024 ? "Valid" : "Expired"}</span></td>
                    <td>
                      <button className="premium-btn" onClick={() => del(d.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === "verify" && (
          <div className="card fade">
            <h2>Verify Certificate</h2>
            <input onChange={(e) => setVerify(e.target.value)} placeholder="Enter ID" /><br /><br />
            <button className="premium-btn" onClick={check}>Verify</button>
            <p>{result}</p>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;