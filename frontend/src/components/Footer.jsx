import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-glow" />
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="brand-icon">🏏</span>
          <span className="brand-name">Cric<span className="brand-accent">Predict</span></span>
          <p className="footer-tagline">AI-powered T20 score prediction using XGBoost machine learning</p>
        </div>

        <div className="footer-info">
          <div className="footer-tech">
            <span className="tech-label">Built with</span>
            {['Python', 'XGBoost', 'Flask', 'React', 'Vite'].map(t => (
              <span className="tech-chip" key={t}>{t}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <span className="footer-copy">
            © 2025 CricPredict — T20 Score Prediction with Machine Learning
          </span>
          <span className="footer-note">
            Model RMSE: 11.97 runs &nbsp;|&nbsp; R²: 82.7% &nbsp;|&nbsp; Trained on 54K+ records
          </span>
        </div>
      </div>
    </footer>
  )
}
