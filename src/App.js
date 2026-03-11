import { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [flat, setFlat] = useState("");
  const [purpose, setPurpose] = useState("");

  const [visitors, setVisitors] = useState(() => {
    const saved = localStorage.getItem("visitors");
    return saved ? JSON.parse(saved) : [];
  });

  // Save visitors to localStorage
  useEffect(() => {
    localStorage.setItem("visitors", JSON.stringify(visitors));
  }, [visitors]);

  // Date + Time format
  const getTime = () => {
    return new Date().toLocaleString([], {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true
    }).toLowerCase();
  };

  const addVisitor = (e) => {
    e.preventDefault();

    if (!name || !phone || !flat || !purpose) return;

    const newVisitor = {
      name,
      phone,
      flat,
      purpose,
      entryTime: getTime(),
      exitTime: ""
    };

    setVisitors([...visitors, newVisitor]);

    setName("");
    setPhone("");
    setFlat("");
    setPurpose("");
  };

  const markExit = (index) => {
    const updatedVisitors = [...visitors];
    updatedVisitors[index].exitTime = getTime();
    setVisitors(updatedVisitors);
  };

  const clearAllVisitors = () => {
    localStorage.removeItem("visitors");
    setVisitors([]);
  };

  return (
    <div className="container">

      <h1>Visitor Management System</h1>

      <button onClick={clearAllVisitors} className="clear-btn">
        Clear All Visitors
      </button>

      <h3>Add Visitor</h3>

      <form onSubmit={addVisitor}>

        <input
          placeholder="Visitor Name"
          value={name}
          required
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Phone Number"
          value={phone}
          required
          maxLength="10"
          onChange={(e) => setPhone(e.target.value)}
        />

        <input
          placeholder="Flat Number"
          value={flat}
          required
          onChange={(e) => setFlat(e.target.value)}
        />

        <input
          placeholder="Purpose of Visit"
          value={purpose}
          required
          onChange={(e) => setPurpose(e.target.value)}
        />

        <button type="submit">Add Visitor</button>

      </form>

      <h3>Visitor List</h3>

      <table>

        <thead>
          <tr>
            <th>Name</th>
            <th>Phone</th>
            <th>Flat</th>
            <th>Purpose</th>
            <th>Entry</th>
            <th>Exit</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {visitors.length === 0 ? (
            <tr>
              <td colSpan="7">No visitors yet</td>
            </tr>
          ) : (
            visitors.map((v, index) => (
              <tr key={index}>
                <td>{v.name}</td>
                <td>{v.phone}</td>
                <td>{v.flat}</td>
                <td>{v.purpose}</td>
                <td>{v.entryTime}</td>
                <td>{v.exitTime || "-"}</td>

                <td>
                  {!v.exitTime ? (
                    <button onClick={() => markExit(index)}>
                      Exit
                    </button>
                  ) : (
                    "Exited"
                  )}
                </td>

              </tr>
            ))
          )}

        </tbody>

      </table>

    </div>
  );
}

export default App;