import React, { useState } from "react";
import "./App.css";

function App() {
  const [robot, setRobot] = useState("Robot A");

  const batteryData = {
    "Robot A": 75,
    "Robot B": 40,
    "Robot C": 90
  };

  const battery = batteryData[robot];
  const status = battery > 50 ? "Normal" : "Low";

  return (
    <div className="container">
      <h1>Robot Battery Dashboard</h1>

      <select onChange={(e) => setRobot(e.target.value)}>
        <option>Robot A</option>
        <option>Robot B</option>
        <option>Robot C</option>
      </select>

      <div className="card">
        <h2>{robot}</h2>
        <p>Battery: {battery}%</p>

        <div className="bar">
          <div
            className="fill"
            style={{ width: `${battery}%` }}
          ></div>
        </div>

        <p>Status: {status}</p>
        <p>Last Updated: {new Date().toLocaleTimeString()}</p>
      </div>
    </div>
  );
}

export default App;