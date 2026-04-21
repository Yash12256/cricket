import { useState, useEffect, useRef } from 'react'
import './Predictor.css'

const API = 'http://localhost:5000'

const TEAMS = [
  "Mumbai Indians", "Chennai Super Kings", "Royal Challengers Bangalore",
  "Kolkata Knight Riders", "Delhi Capitals", "Rajasthan Royals",
  "Sunrisers Hyderabad", "Punjab Kings", "Lucknow Super Giants",
  "Gujarat Titans", "India", "Australia", "England", "Pakistan",
  "South Africa", "New Zealand", "West Indies", "Sri Lanka",
  "Bangladesh", "Afghanistan"
]

const VENUES = [
  "Wankhede Stadium", "Eden Gardens", "M. Chinnaswamy Stadium",
  "MA Chidambaram Stadium", "Narendra Modi Stadium", "Arun Jaitley Stadium",
  "Rajiv Gandhi International Stadium", "Punjab Cricket Association Stadium",
  "Sawai Mansingh Stadium", "DY Patil Stadium", "Lord's Cricket Ground",
  "MCG", "Sydney Cricket Ground", "Old Trafford", "The Oval",
  "National Stadium Karachi", "Gaddafi Stadium", "SuperSport Park",
  "Newlands", "Dubai International Cricket Stadium"
]

function AnimatedNumber({ value, duration = 1200 }) {
  const [display, setDisplay] = useState(0)
  const start = useRef(0)
  const raf   = useRef(null)

  useEffect(() => {
    if (value === 0) return
    const startTime = performance.now()
    const from = start.current
    const to   = value

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1)
      const ease = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(from + (to - from) * ease))
      if (progress < 1) raf.current = requestAnimationFrame(step)
      else start.current = to
    }
    raf.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf.current)
  }, [value, duration])

  return <span>{display}</span>
}

export default function Predictor() {
  const [form, setForm] = useState({
    batting_team:      '',
    bowling_team:      '',
    venue:             '',
    overs_completed:   '',
    runs_scored:       '',
    wickets_fallen:    '',
    last_5_overs_runs: '',
  })
  const [result,  setResult]  = useState(null)
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState('')

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const crr = form.overs_completed && form.runs_scored
    ? (parseFloat(form.runs_scored) / parseFloat(form.overs_completed)).toFixed(2)
    : null

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setResult(null)

    // Validate teams differ
    if (form.batting_team === form.bowling_team) {
      setError('Batting and bowling teams must be different.')
      return
    }

    setLoading(true)
    try {
      const body = {
        ...form,
        overs_completed:   parseInt(form.overs_completed),
        runs_scored:       parseInt(form.runs_scored),
        wickets_fallen:    parseInt(form.wickets_fallen),
        last_5_overs_runs: parseInt(form.last_5_overs_runs),
      }
      const res  = await fetch(`${API}/predict`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(body),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Prediction failed')
      setResult(data)
    } catch (err) {
      setError(err.message || 'Could not connect to prediction server. Make sure the Flask API is running.')
    } finally {
      setLoading(false)
    }
  }

  const reset = () => { setResult(null); setError('') }

  return (
    <div className="predictor section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">AI Predictor</span>
          <h2 className="section-title">T20 Score <span className="gradient-text">Predictor</span></h2>
          <p className="section-sub">Enter the current match situation and get an instant ML-powered final score prediction</p>
        </div>

        <div className="predictor-layout">
          {/* ── Form ── */}
          <form className="pred-form glass-card" onSubmit={handleSubmit}>
            <div className="form-section-label">Match Setup</div>

            <div className="form-row">
              <div className="form-group">
                <label>Batting Team</label>
                <select required value={form.batting_team} onChange={e => set('batting_team', e.target.value)}>
                  <option value="">Select team...</option>
                  {TEAMS.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Bowling Team</label>
                <select required value={form.bowling_team} onChange={e => set('bowling_team', e.target.value)}>
                  <option value="">Select team...</option>
                  {TEAMS.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Venue</label>
              <select required value={form.venue} onChange={e => set('venue', e.target.value)}>
                <option value="">Select venue...</option>
                {VENUES.map(v => <option key={v} value={v}>{v}</option>)}
              </select>
            </div>

            <div className="form-section-label" style={{ marginTop: 24 }}>Live Scorecard</div>

            <div className="form-row">
              <div className="form-group">
                <label>Overs Completed <span className="hint">(1–19)</span></label>
                <input
                  type="number" min="1" max="19" required
                  placeholder="e.g. 10"
                  value={form.overs_completed}
                  onChange={e => set('overs_completed', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Runs Scored</label>
                <input
                  type="number" min="0" max="400" required
                  placeholder="e.g. 90"
                  value={form.runs_scored}
                  onChange={e => set('runs_scored', e.target.value)}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Wickets Fallen <span className="hint">(0–10)</span></label>
                <input
                  type="number" min="0" max="10" required
                  placeholder="e.g. 3"
                  value={form.wickets_fallen}
                  onChange={e => set('wickets_fallen', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Last 5 Overs Runs</label>
                <input
                  type="number" min="0" max="120" required
                  placeholder="e.g. 45"
                  value={form.last_5_overs_runs}
                  onChange={e => set('last_5_overs_runs', e.target.value)}
                />
              </div>
            </div>

            {crr && (
              <div className="crr-preview">
                <span>Current Run Rate</span>
                <strong>{crr}</strong>
              </div>
            )}

            {error && <div className="pred-error">{error}</div>}

            <button type="submit" className="btn-gold pred-submit" disabled={loading}>
              {loading ? <span className="spinner" /> : '🔮'}
              {loading ? 'Predicting...' : 'Predict Final Score'}
            </button>
          </form>

          {/* ── Result Panel ── */}
          <div className="result-panel">
            {!result && !loading && (
              <div className="result-empty glass-card">
                <div className="empty-icon">🏏</div>
                <p>Fill in the match details and click <strong>Predict Final Score</strong> to see the AI prediction</p>
                <div className="api-note">
                  <span className="badge-dot" style={{ background: 'var(--accent-gold)' }} />
                  Make sure Flask API is running on port 5000
                </div>
              </div>
            )}

            {loading && (
              <div className="result-loading glass-card">
                <div className="loading-cricket">🏏</div>
                <p>Analyzing match data...</p>
              </div>
            )}

            {result && (
              <div className="result-card glass-card">
                <div className="result-header">
                  <span className="result-tag">Predicted Final Score</span>
                  <button className="reset-btn" onClick={reset}>&#x2715; New</button>
                </div>

                <div className="result-score">
                  <AnimatedNumber value={result.predicted_score} />
                  <span className="score-unit">runs</span>
                </div>

                <div className="confidence-range">
                  <span className="cr-label">Confidence Range</span>
                  <div className="cr-bar-wrap">
                    <span className="cr-low">{result.confidence_range.low}</span>
                    <div className="cr-bar">
                      <div className="cr-fill" />
                    </div>
                    <span className="cr-high">{result.confidence_range.high}</span>
                  </div>
                </div>

                <div className="result-meta">
                  {[
                    { icon: '📈', label: 'Current RR',  value: result.current_run_rate },
                    { icon: '🎯', label: 'Required RR', value: result.required_run_rate },
                    { icon: '⚡', label: 'Runs to Go',  value: result.runs_to_go },
                    { icon: '🏏', label: 'Balls Left',  value: result.balls_remaining },
                  ].map((m, i) => (
                    <div className="meta-item" key={i}>
                      <span className="meta-icon">{m.icon}</span>
                      <span className="meta-label">{m.label}</span>
                      <strong className="meta-value">{m.value}</strong>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
