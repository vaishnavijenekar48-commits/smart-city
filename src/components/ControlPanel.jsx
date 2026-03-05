import { useState } from "react";

function ControlPanel({ onRun }) {
  const [rainfall, setRainfall] = useState(20);
  const [traffic, setTraffic] = useState(30);
  const [drainage, setDrainage] = useState(50);
  const [population, setPopulation] = useState(100);
  const [road, setRoad] = useState("None");
  const [climate, setClimate] = useState("Normal");

  const simulate = () => {
    let adjustedRainfall = rainfall;

    if (climate === "Storm") adjustedRainfall += 40;
    if (climate === "Heavy Rain") adjustedRainfall += 20;
    if (climate === "Heatwave") adjustedRainfall -= 10;

    onRun({
      rainfall: adjustedRainfall,
      traffic,
      drainage,
      population,
      road
    });
  };

  return (
    <div>

      <div className="control-group">
        <label>Rainfall ({rainfall} mm)</label>
        <input
          type="range"
          min="0"
          max="100"
          value={rainfall}
          onChange={(e) => setRainfall(Number(e.target.value))}
        />
      </div>

      <div className="control-group">
        <label>Traffic Surge ({traffic}%)</label>
        <input
          type="range"
          min="0"
          max="100"
          value={traffic}
          onChange={(e) => setTraffic(Number(e.target.value))}
        />
      </div>

      <div className="control-group">
        <label>Drainage Capacity ({drainage}%)</label>
        <input
          type="range"
          min="10"
          max="100"
          value={drainage}
          onChange={(e) => setDrainage(Number(e.target.value))}
        />
      </div>

      <div className="control-group">
        <label>Population Density</label>
        <input
          type="range"
          min="50"
          max="500"
          value={population}
          onChange={(e) => setPopulation(Number(e.target.value))}
        />
      </div>

      <div className="control-group">
        <label>Road Closure</label>
        <select onChange={(e) => setRoad(e.target.value)}>
          <option>None</option>
          <option>Main Highway</option>
          <option>City Center</option>
        </select>
      </div>

      <div className="control-group">
        <label>Climate Mode</label>
        <select onChange={(e) => setClimate(e.target.value)}>
          <option>Normal</option>
          <option>Heavy Rain</option>
          <option>Storm</option>
          <option>Heatwave</option>
        </select>
      </div>

      <button onClick={simulate}>Run Simulation</button>

    </div>
  );
}

export default ControlPanel;