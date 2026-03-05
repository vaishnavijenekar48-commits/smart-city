import { useState } from "react";
import ControlPanel from "./components/ControlPanel";
import ThreeDMap from "./components/ThreeDMap";
import "./index.css";

function App() {
  const [results, setResults] = useState(null);
  const [floodLevel, setFloodLevel] = useState(0);

  const runSimulation = (data) => {
    const rainfall = Number(data.rainfall);
    const drainage = Number(data.drainage);
    const traffic = Number(data.traffic);
    const population = Number(data.population);

    const floodIndex = rainfall / drainage;
    const trafficIndex = traffic / 100;

    const riskScore = Math.min((floodIndex * 50 + trafficIndex * 50), 100);

    const floodRisk =
      floodIndex > 1.2 ? "Severe" :
      floodIndex > 0.8 ? "Moderate" :
      "Low";

    const congestion =
      traffic > 70 ? "Severe" :
      traffic > 40 ? "High" :
      "Normal";

    const delay = Math.round(10 + traffic * 0.2);

    const economicLoss =
      Math.round((delay * population * 0.5) + floodIndex * 2000);

    const suggestions = [];

    if (floodIndex > 1) suggestions.push("Deploy water pumps in Baner");
    if (traffic > 60) suggestions.push("Activate traffic diversion to Bypass");
    if (riskScore > 70) suggestions.push("Send early citizen alerts (SMS)");

    // ---------------- IoT Sensor Simulation ----------------
    const sensors = {
      rainfallSensor: rainfall + " mm",
      waterLevel: (floodIndex * 1.3).toFixed(2) + " m",
      drainageLoad: Math.min(100, Math.round((rainfall / drainage) * 100)) + "%",
      trafficDensity:
        traffic > 70 ? "High" :
        traffic > 40 ? "Medium" :
        "Low"
    };

    setFloodLevel(floodIndex);
    setResults({
      riskScore: riskScore.toFixed(1),
      floodRisk,
      congestion,
      delay,
      economicLoss,
      suggestions,
      sensors
    });
  };

  return (
    <div className="app-container">
      
      {/* LEFT PANEL: Dashboard & Controls */}
      <div className="sidebar">
        <h2 className="brand-title">PUNE URBAN SHIELD</h2>
        <hr className="divider" />

        <ControlPanel onRun={runSimulation} />

        {results && (
          <div className="results fade-in">
            <h3>Urban Risk Score</h3>
            <h1 className={results.riskScore > 70 ? "text-red" : "text-green"}>
              {results.riskScore}%
            </h1>

            <div className="data-grid">
              <p><b>Flood Risk:</b> <span className={results.floodRisk === 'Severe' ? 'text-red' : ''}>{results.floodRisk}</span></p>
              <p><b>Congestion:</b> <span className={results.congestion === 'Severe' ? 'text-red' : ''}>{results.congestion}</span></p>
              <p><b>Est. Delay:</b> {results.delay} mins</p>
              <p><b>Econ Loss:</b> ₹{results.economicLoss.toLocaleString()}</p>
            </div>

            <div className="action-box">
              <h4>System Suggestions</h4>
              <ul>
                {results.suggestions.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>

            {/* ---------------- IoT Sensor Dashboard ---------------- */}
            <div className="sensor-box">
              <h4>Live City Sensors</h4>
              <p>🌧 Rainfall: <b>{results.sensors.rainfallSensor}</b></p>
              <p>🌊 Water Level: <b>{results.sensors.waterLevel}</b></p>
              <p>🚰 Drainage Load: <b>{results.sensors.drainageLoad}</b></p>
              <p>🚦 Traffic Density: <b>{results.sensors.trafficDensity}</b></p>
            </div>
          </div>
        )}
      </div>

      {/* RIGHT PANEL: 3D Digital Twin Map */}
      <div className="map-container">
        <ThreeDMap floodLevel={floodLevel} />

        {/* Emergency Alert Overlay (Triggers on High Risk)
        {results && results.riskScore > 70 && (
          <div className="emergency-alert">
            🚨 CRITICAL ALERT: IMMEDIATE EVACUATION RECOMMENDED 🚨
            <br />
            <small style={{ fontWeight: 'normal', fontSize: '1rem' }}>
              Safe Evacuation Route to Pune University Activated on Map
            </small>
          </div>
        )} */}
      </div>

    </div>
  );
}

export default App;