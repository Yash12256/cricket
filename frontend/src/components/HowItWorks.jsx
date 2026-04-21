import './HowItWorks.css'

const steps = [
  {
    icon: '📊',
    title: 'Data Collection',
    desc: 'We generated 54,000+ realistic T20 innings records spanning IPL teams and international sides across 20 iconic venues.',
    color: '#3b82f6',
  },
  {
    icon: '⚙️',
    title: 'Feature Engineering',
    desc: 'Raw data is enriched with current run rate, momentum score, phase of play (Powerplay/Middle/Death), wicket pressure index, and projected scores.',
    color: '#8b5cf6',
  },
  {
    icon: '🤖',
    title: 'XGBoost Model',
    desc: 'An XGBoost Regressor with 500 trees learns non-linear relationships between match state features and final innings score.',
    color: '#f59e0b',
  },
  {
    icon: '🎯',
    title: 'Live Prediction',
    desc: 'Enter the current match situation and our trained model instantly predicts the final score with a ±8 run confidence band.',
    color: '#10b981',
  },
]

const features = [
  { icon: '🏏', label: 'Phase Awareness',       desc: 'Powerplay, Middle & Death overs handled differently' },
  { icon: '💨', label: 'Momentum Tracking',     desc: 'Last 5 overs run rate as a key signal' },
  { icon: '⚡', label: 'Wicket Pressure Index', desc: 'Fewer wickets = higher run rate projection' },
  { icon: '🏟️', label: 'Venue Intelligence',   desc: 'High-scoring vs defensive pitches factored in' },
  { icon: '🔢', label: 'Projected Scores',      desc: 'CRR & momentum projections as engineered features' },
  { icon: '🔄', label: 'Real-Time Ready',       desc: 'API responds in under 50ms for live use' },
]

export default function HowItWorks() {
  return (
    <div className="how section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Under The Hood</span>
          <h2 className="section-title">How The <span className="gradient-text">AI Works</span></h2>
          <p className="section-sub">From raw match data to a precision score prediction — in four steps</p>
        </div>

        {/* Steps */}
        <div className="steps-grid">
          {steps.map((s, i) => (
            <div className="step-card glass-card" key={i} style={{ '--step-color': s.color }}>
              <div className="step-number">{String(i + 1).padStart(2, '0')}</div>
              <div className="step-icon">{s.icon}</div>
              <h3 className="step-title">{s.title}</h3>
              <p className="step-desc">{s.desc}</p>
              <div className="step-line" />
            </div>
          ))}
        </div>

        {/* Feature chips */}
        <div className="features-section">
          <h3 className="features-heading">Key Model Features</h3>
          <div className="features-grid">
            {features.map((f, i) => (
              <div className="feature-chip glass-card" key={i}>
                <span className="chip-icon">{f.icon}</span>
                <div>
                  <div className="chip-label">{f.label}</div>
                  <div className="chip-desc">{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Model details banner */}
        <div className="model-banner glass-card">
          <div className="banner-item">
            <span className="banner-icon">🌳</span>
            <strong>500</strong>
            <span>Estimators</span>
          </div>
          <div className="banner-divider" />
          <div className="banner-item">
            <span className="banner-icon">📏</span>
            <strong>Max Depth 6</strong>
            <span>Tree Depth</span>
          </div>
          <div className="banner-divider" />
          <div className="banner-item">
            <span className="banner-icon">🎓</span>
            <strong>0.05</strong>
            <span>Learning Rate</span>
          </div>
          <div className="banner-divider" />
          <div className="banner-item">
            <span className="banner-icon">📦</span>
            <strong>15</strong>
            <span>Input Features</span>
          </div>
        </div>
      </div>
    </div>
  )
}
