import './StatsSection.css'

const modelStats = [
  { label: 'RMSE',        value: '11.97', unit: 'runs',    icon: '📉', color: '#3b82f6' },
  { label: 'MAE',         value: '8.35',  unit: 'runs',    icon: '🎯', color: '#10b981' },
  { label: 'R² Score',    value: '82.7',  unit: '%',       icon: '📈', color: '#f59e0b' },
  { label: 'Training Set',value: '43K+',  unit: 'records', icon: '📊', color: '#8b5cf6' },
]

const featureImportance = [
  { name: 'Projected Score (Momentum)', pct: 94 },
  { name: 'Projected Score (CRR)',       pct: 88 },
  { name: 'Runs Scored',                pct: 82 },
  { name: 'Current Run Rate',           pct: 76 },
  { name: 'Momentum RPO',              pct: 68 },
  { name: 'Overs Completed',           pct: 61 },
  { name: 'Last 5 Overs Runs',         pct: 55 },
  { name: 'Wickets Remaining',         pct: 42 },
  { name: 'Wicket Pressure',           pct: 38 },
  { name: 'Venue',                     pct: 28 },
]

const teams = [
  { name: 'Mumbai Indians', abbr: 'MI', color: '#1d4ed8' },
  { name: 'Chennai Super Kings', abbr: 'CSK', color: '#ca8a04' },
  { name: 'Royal Challengers', abbr: 'RCB', color: '#dc2626' },
  { name: 'Kolkata Knight Riders', abbr: 'KKR', color: '#7c3aed' },
  { name: 'India', abbr: 'IND', color: '#2563eb' },
  { name: 'Australia', abbr: 'AUS', color: '#d97706' },
]

export default function StatsSection() {
  return (
    <div className="stats-section section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Performance</span>
          <h2 className="section-title">Model <span className="gradient-text">Analytics</span></h2>
          <p className="section-sub">Real evaluation results from testing on 10,000+ unseen match records</p>
        </div>

        {/* Metric cards */}
        <div className="metric-cards">
          {modelStats.map((s, i) => (
            <div className="metric-card glass-card" key={i} style={{ '--mc': s.color }}>
              <span className="mc-icon">{s.icon}</span>
              <div className="mc-value">
                {s.value}<span className="mc-unit">{s.unit}</span>
              </div>
              <div className="mc-label">{s.label}</div>
              <div className="mc-glow" />
            </div>
          ))}
        </div>

        <div className="stats-row">
          {/* Feature importance */}
          <div className="fi-card glass-card">
            <h3 className="fi-title">Feature Importance</h3>
            <p className="fi-sub">Relative contribution to prediction accuracy</p>
            <div className="fi-list">
              {featureImportance.map((f, i) => (
                <div className="fi-row" key={i}>
                  <span className="fi-name">{f.name}</span>
                  <div className="fi-bar-wrap">
                    <div
                      className="fi-bar"
                      style={{ width: `${f.pct}%`, animationDelay: `${i * 0.08}s` }}
                    />
                  </div>
                  <span className="fi-pct">{f.pct}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Teams covered */}
          <div className="teams-card glass-card">
            <h3 className="fi-title">Teams Covered</h3>
            <p className="fi-sub">IPL franchises + International sides</p>
            <div className="teams-grid">
              {teams.map((t, i) => (
                <div className="team-badge" key={i} style={{ '--tc': t.color }}>
                  <div className="team-abbr">{t.abbr}</div>
                  <div className="team-name">{t.name}</div>
                </div>
              ))}
            </div>
            <div className="more-teams">+ 14 more teams included</div>

            <div className="venue-stat">
              <div className="vs-number">20</div>
              <div className="vs-label">Iconic venues across the world<br />
                <span>Wankhede · MCG · Lord's · Gaddafi · Eden Gardens · Dubai...</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
