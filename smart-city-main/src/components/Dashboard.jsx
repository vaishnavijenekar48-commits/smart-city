import React from 'react';

function Dashboard({ stats, sensors, suggestions, weather }) {
    if (!stats) {
        return (
            <div className="dashboard">
                <div className="risk-score-block">
                    <div className="risk-score-label" style={{ color: 'var(--text-hi)', fontSize: 18 }}>REAL TIME AI CITY MODEL</div>
                    <div className="risk-score-value" style={{ color: 'var(--accent)', fontSize: 24, padding: 20 }}>AWAITING RUN</div>
                </div>
            </div>
        );
    }

    const { alertLevel, floodLevel, totalPop, riskScore } = stats;

    let alColor = alertLevel === 'CRITICAL' ? 'var(--red)' : alertLevel === 'WARNING' ? 'var(--orange)' : 'var(--green)';
    let rColor = riskScore > 70 ? 'var(--red)' : riskScore > 40 ? 'var(--orange)' : 'var(--accent)';

    return (
        <div className="dashboard">
            <div className="alert-level-banner" style={{ borderColor: alColor, color: alColor, background: `rgba(${alColor === 'var(--red)' ? '220, 38, 38' : alColor === 'var(--orange)' ? '234, 88, 12' : '5, 150, 105'}, 0.05)` }}>
                <div className="al-dot" style={{ background: alColor }} />
                <div className="al-text">ALERT LEVEL: {alertLevel}</div>
                {alertLevel === 'CRITICAL' && <div className="al-blink">● LIVE REC</div>}
            </div>

            <div className="risk-score-block">
                <div className="risk-score-label">COMPOSITE RISK INDEX</div>
                <div className="risk-score-value" style={{ color: rColor }}>
                    {riskScore}<span className="risk-score-pct">%</span>
                </div>
                <div className="risk-bar-track">
                    <div className="risk-bar-fill" style={{ width: `${riskScore}%`, background: rColor }} />
                </div>
            </div>

            <div className="metrics-grid">
                <div className="metric-card">
                    <div className="metric-icon">🌊</div>
                    <div className="metric-body">
                        <div className="metric-label">EST. FLOOD RISK</div>
                        <div className="metric-value">{floodLevel}</div>
                        <div className="metric-sub">Peak elevation surge</div>
                    </div>
                </div>
                <div className="metric-card">
                    <div className="metric-icon">👥</div>
                    <div className="metric-body">
                        <div className="metric-label">IMPACTED POPULATION</div>
                        <div className="metric-value">{totalPop}</div>
                        <div className="metric-sub">in vulnerable zones</div>
                    </div>
                </div>
            </div>

            <div className="panel-section">
                <div className="section-header">LIVE SENSOR FEEDS</div>
                {sensors?.map((s) => (
                    <div key={s.id} className={`sensor-row ${s.alert ? 'sensor-alert' : ''}`}>
                        {s.alert && <div className="sensor-ping" />}
                        <span className="sensor-icon">📡</span>
                        <span className="sensor-label">{s.label}</span>
                        <span className="sensor-value">{s.value}</span>
                    </div>
                ))}
            </div>

            <div className="panel-section">
                <div className="section-header">AI RECOMMENDATIONS</div>
                {suggestions?.map((s, i) => (
                    <div key={i} className="suggestion-row">
                        <span className="sug-icon">⚡</span>
                        <span className="sug-text">{s}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Dashboard;
