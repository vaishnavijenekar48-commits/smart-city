import { useState, useCallback } from 'react';
import LandingPage from './pages/LandingPage';
import ControlPanel from './components/ControlPanel';
import Dashboard from './components/Dashboard';
import HexMap from './components/HexMap';
import AlertOverlay from './components/AlertOverlay';
import { runSimulation } from './utils/simulationEngine';
import { useWeatherData } from './hooks/useWeatherData';
import './index.css';

export default function App() {
  const [screen, setScreen] = useState('landing'); // 'landing' | 'dashboard'
  const [simResult, setSimResult] = useState(null);
  const [viewMode, setViewMode] = useState('combined');
  const [isRunning, setIsRunning] = useState(false);

  // Live weather is fetched once, passed to ControlPanel as seed values
  const { weather } = useWeatherData();

  const handleLaunch = () => {
    setScreen('dashboard');
  };

  const handleRun = useCallback((params) => {
    setIsRunning(true);
    setTimeout(() => {
      const result = runSimulation(params);
      setSimResult(result);
      setIsRunning(false);
    }, 80);
  }, []);

  // ── Landing page ────────────────────────────────────────────────────────
  if (screen === 'landing') {
    return <LandingPage onLaunch={handleLaunch} />;
  }

  // ── Dashboard / Simulation screen ───────────────────────────────────────
  return (
    <div className="app-shell">

      {/* Top bar */}
      <header className="top-bar">
        <div className="top-bar-left">
          <button className="back-btn" onClick={() => setScreen('landing')} title="Back to landing">
            ←
          </button>
          <span className="brand-icon">🏙️</span>
          <div>
            <div className="brand-name">PUNE URBAN SHIELD</div>
            <div className="brand-sub">Real-Time Infrastructure Management</div>
          </div>
        </div>
        <div className="top-bar-right">
          {weather && (
            <div className="top-weather">
              <span>{weather.icon}</span>
              <span>{weather.temperature}°C</span>
              <span className="tw-sep">·</span>
              <span>{weather.rain} mm rain</span>
              <span className="tw-sep">·</span>
              <span>Pune Region</span>
            </div>
          )}
          <span className="live-badge">● LIVE</span>
        </div>
      </header>

      {/* Main area */}
      <div className="main-area">
        <aside className="sidebar">
          <ControlPanel
            onRun={handleRun}
            viewMode={viewMode}
            onViewMode={setViewMode}
            isRunning={isRunning}
            weatherSeed={weather}
          />
          <Dashboard
            stats={simResult?.stats}
            sensors={simResult?.sensors}
            suggestions={simResult?.suggestions}
            weather={weather}
          />
        </aside>

        <section className="map-area">
          <HexMap
            hexData={simResult?.hexData}
            showEvacuation={simResult?.showEvacuation}
            viewMode={viewMode}
          />

          {simResult?.stats && (
            <AlertOverlay
              alertLevel={simResult.stats.alertLevel}
              floodLevel={simResult.stats.floodLevel}
              totalPop={simResult.stats.totalPop}
            />
          )}


        </section>
      </div>
    </div>
  );
}