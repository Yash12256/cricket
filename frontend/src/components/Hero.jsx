import './Hero.css'

export default function Hero({ setActiveSection }) {
  const scrollToPredict = () => {
    document.getElementById('predict')?.scrollIntoView({ behavior: 'smooth' })
    setActiveSection('predict')
  }

  return (
    <div className="hero">
      <div className="hero-bg-orbs">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>

      <div className="container hero-content">
        <div className="hero-badge fade-in-up">
          <span className="badge-dot" />
          AI-Powered T20 Score Predictor
        </div>

        <h1 className="hero-title fade-in-up">
          Predict The <span className="gradient-text">Perfect Score</span><br />
          Before It Happens
        </h1>

        <p className="hero-subtitle fade-in-up">
          Our XGBoost machine learning model analyzes live match data —
          overs, wickets, run rate and momentum — to predict the final T20 score
          with pinpoint accuracy.
        </p>

        <div className="hero-actions fade-in-up">
          <button className="btn-gold hero-btn-main" onClick={scrollToPredict}>
            <span>🏏</span> Start Predicting
          </button>
          <button
            className="btn-outline"
            onClick={() => document.getElementById('how')?.scrollIntoView({ behavior: 'smooth' })}
          >
            How It Works
          </button>
        </div>

        <div className="hero-stats fade-in-up">
          {[
            { value: '54K+',   label: 'Training Records' },
            { value: '82.7%',  label: 'R² Accuracy' },
            { value: '±12',    label: 'Avg Run Error' },
            { value: '20+',    label: 'Teams Covered' },
          ].map((s, i) => (
            <div className="hero-stat" key={i}>
              <span className="stat-value">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Animated cricket pitch */}
      <div className="pitch-visual">
        <div className="pitch-oval">
          <div className="pitch-strip" />
          <div className="crease crease-top" />
          <div className="crease crease-bottom" />
          <div className="pitch-bail">🏏</div>
        </div>
      </div>
    </div>
  )
}
