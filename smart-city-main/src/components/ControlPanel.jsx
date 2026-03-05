import { useState } from 'react';

const PRESETS = {
  Normal: { rainfall: 15, traffic: 25, drainage: 70, population: 150, road: 'None', climate: 'Normal' },
  Monsoon: { rainfall: 65, traffic: 55, drainage: 45, population: 250, road: 'None', climate: 'Heavy Rain' },
  Extreme: { rainfall: 95, traffic: 80, drainage: 20, population: 400, road: 'Main Highway', climate: 'Storm' },
  Heatwave: { rainfall: 5, traffic: 70, drainage: 90, population: 200, road: 'None', climate: 'Heatwave' },
};

function Slider({ label, icon, value, min, max, unit, onChange, warnAt }) {
  const pct = ((value - min) / (max - min)) * 100;
  const warn = warnAt !== undefined && value >= warnAt;
  return (
    <div className="ctrl-group">
      <div className="ctrl-label">
        <span>{icon} {label}</span>
        <span className={`ctrl-val ${warn ? 'warn-val' : ''}`}>{value}{unit}</span>
      </div>
      <div className="slider-track">
        <input
          type="range" min={min} max={max} value={value}
          onChange={(e) => onChange(Number(e.target.value))}
        />
        <div className="slider-fill" style={{ width: `${pct}%`, background: warn ? '#ff5f14' : '#00e5ff' }} />
      </div>
    </div>
  );
}

function Select({ label, icon, value, options, onChange }) {
  return (
    <div className="ctrl-group">
      <div className="ctrl-label">
        <span>{icon} {label}</span>
      </div>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </div>
  );
}

function ControlPanel({ onRun, viewMode, onViewMode, isRunning, weatherSeed }) {
  const [rainfall, setRainfall] = useState(weatherSeed?.suggestedRainfall ?? 20);
  const [traffic, setTraffic] = useState(30);
  const [drainage, setDrainage] = useState(60);
  const [population, setPopulation] = useState(150);
  const [road, setRoad] = useState('None');
  const [climate, setClimate] = useState('Normal');
  const [active, setActive] = useState(null);

  const applyPreset = (name) => {
    const p = PRESETS[name];
    setRainfall(p.rainfall); setTraffic(p.traffic);
    setDrainage(p.drainage); setPopulation(p.population);
    setRoad(p.road); setClimate(p.climate);
    setActive(name);
  };

  const simulate = () => {
    let adj = rainfall;
    if (climate === 'Storm') adj = Math.min(100, adj + 40);
    if (climate === 'Heavy Rain') adj = Math.min(100, adj + 20);
    if (climate === 'Heatwave') adj = Math.max(0, adj - 10);
    onRun({ rainfall: adj, traffic, drainage, population, road, climate });
    setActive(null);
  };

  return (
    <div className="control-panel">

      {/* Scenario Presets */}
      <div className="presets-row">
        {Object.keys(PRESETS).map((name) => (
          <button
            key={name}
            className={`preset-btn ${active === name ? 'preset-active' : ''}`}
            onClick={() => applyPreset(name)}
          >
            {name}
          </button>
        ))}
      </div>

      {/* Environment Inputs */}
      <div className="ctrl-section-title">ENVIRONMENT</div>
      <Slider label="Rainfall" icon="🌧" value={rainfall} min={0} max={100} unit=" mm/hr"
        onChange={setRainfall} warnAt={60} />
      <Slider label="Drainage Capacity" icon="🚰" value={drainage} min={5} max={100} unit="%"
        onChange={setDrainage} />
      <Select label="Climate Mode" icon="🌡" value={climate}
        options={['Normal', 'Heavy Rain', 'Storm', 'Heatwave']}
        onChange={setClimate} />

      {/* Urban Inputs */}
      <div className="ctrl-section-title">URBAN VARIABLES</div>
      <Slider label="Traffic Surge" icon="🚦" value={traffic} min={0} max={100} unit="%"
        onChange={setTraffic} warnAt={60} />
      <Slider label="Population Density" icon="👥" value={population} min={50} max={500} unit="k"
        onChange={setPopulation} />
      <Select label="Road Closure" icon="🛣" value={road}
        options={['None', 'Main Highway', 'City Center']}
        onChange={setRoad} />

      {/* Simulate Button */}
      <button className={`run-sim-btn ${isRunning ? 'run-btn-loading' : ''}`} onClick={simulate} disabled={isRunning}>
        {isRunning ? '⏳ COMPUTING...' : '▶ RUN SIMULATION'}
      </button>

      {/* View Mode Toggle */}
      <div className="ctrl-section-title" style={{ marginTop: 20 }}>VISUALISATION MODE</div>
      <div className="view-mode-row">
        {['combined', 'flood', 'traffic'].map((m) => (
          <button
            key={m}
            className={`view-btn ${viewMode === m ? 'view-btn-active' : ''}`}
            onClick={() => onViewMode(m)}
          >
            {m === 'combined' ? '⚡ Combined' : m === 'flood' ? '🌊 Flood' : '🚦 Traffic'}
          </button>
        ))}
      </div>
    </div>
  );
}

export default ControlPanel;