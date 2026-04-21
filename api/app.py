"""
T20 Cricket Score Prediction - Flask REST API
"""

import os
import sys

# Ensure model module is importable
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'model'))

from flask import Flask, request, jsonify
from flask_cors import CORS
import predict as predictor

app = Flask(__name__)
CORS(app)  # Allow all origins (frontend on different port)


# ─── Health Check ────────────────────────────────────────────────────────────
@app.route('/', methods=['GET'])
def health():
    return jsonify({
        'status': 'ok',
        'message': 'T20 Cricket Score Prediction API is running 🏏'
    })


# ─── Get Teams ───────────────────────────────────────────────────────────────
@app.route('/teams', methods=['GET'])
def get_teams():
    try:
        teams = predictor.get_teams()
        return jsonify({'teams': sorted(teams)})
    except Exception as e:
        return jsonify({'error': str(e)}), 500


# ─── Get Venues ──────────────────────────────────────────────────────────────
@app.route('/venues', methods=['GET'])
def get_venues():
    try:
        venues = predictor.get_venues()
        return jsonify({'venues': sorted(venues)})
    except Exception as e:
        return jsonify({'error': str(e)}), 500


# ─── Predict Score ───────────────────────────────────────────────────────────
@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.get_json(force=True)

        # Validate required fields
        required = ['batting_team', 'bowling_team', 'venue',
                    'overs_completed', 'runs_scored',
                    'wickets_fallen', 'last_5_overs_runs']
        missing = [f for f in required if f not in data]
        if missing:
            return jsonify({'error': f'Missing fields: {missing}'}), 400

        overs    = int(data['overs_completed'])
        runs     = int(data['runs_scored'])
        wickets  = int(data['wickets_fallen'])
        last5    = int(data['last_5_overs_runs'])

        # Input validation
        if not (1 <= overs <= 19):
            return jsonify({'error': 'overs_completed must be between 1 and 19'}), 400
        if runs < 0:
            return jsonify({'error': 'runs_scored must be >= 0'}), 400
        if not (0 <= wickets <= 10):
            return jsonify({'error': 'wickets_fallen must be between 0 and 10'}), 400
        if last5 < 0:
            return jsonify({'error': 'last_5_overs_runs must be >= 0'}), 400

        result = predictor.predict(
            batting_team      = data['batting_team'],
            bowling_team      = data['bowling_team'],
            venue             = data['venue'],
            overs_completed   = overs,
            runs_scored       = runs,
            wickets_fallen    = wickets,
            last_5_overs_runs = last5,
        )

        balls_rem = result['balls_remaining']
        runs_rem  = max(0, result['predicted_score'] - runs)
        req_rr    = round(runs_rem / (balls_rem / 6), 2) if balls_rem > 0 else 0

        return jsonify({
            'predicted_score':    result['predicted_score'],
            'confidence_range': {
                'low':  result['low'],
                'high': result['high'],
            },
            'current_run_rate':   result['current_run_rate'],
            'required_run_rate':  req_rr,
            'balls_remaining':    balls_rem,
            'runs_to_go':         runs_rem,
        })

    except Exception as e:
        return jsonify({'error': str(e)}), 500


# ─── Run ─────────────────────────────────────────────────────────────────────
if __name__ == '__main__':
    print("Starting T20 Cricket Prediction API on http://localhost:5000")
    app.run(debug=True, port=5000, host='0.0.0.0')
