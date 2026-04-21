"""
T20 Cricket Score Prediction - Inference Helper
Loads saved model artifacts and runs predictions
"""

import os
import pickle
import numpy as np
import pandas as pd


MODEL_PATH = os.path.join(os.path.dirname(__file__), 'cricket_model.pkl')

_artifacts = None  # lazy-load cache


def load_artifacts():
    global _artifacts
    if _artifacts is None:
        with open(MODEL_PATH, 'rb') as f:
            _artifacts = pickle.load(f)
    return _artifacts


def engineer_single(row: dict) -> dict:
    """Apply feature engineering to a single input row dict."""
    overs  = row['overs_completed']
    runs   = row['runs_scored']
    wkts   = row['wickets_fallen']
    l5r    = row['last_5_overs_runs']

    crr    = runs / overs if overs > 0 else 0
    phase  = 1 if overs <= 6 else (2 if overs <= 15 else 3)
    wkts_r = 10 - wkts
    proj_crr      = crr * 20
    momentum_rpo  = l5r / 5.0
    proj_momentum = runs + momentum_rpo * (20 - overs)
    balls_rem     = (20 - overs) * 6
    wkt_pressure  = wkts / (overs + 1)

    return {
        'overs_completed':       overs,
        'runs_scored':           runs,
        'wickets_fallen':        wkts,
        'current_run_rate':      round(crr, 2),
        'last_5_overs_runs':     l5r,
        'balls_remaining':       balls_rem,
        'phase':                 phase,
        'wickets_remaining':     wkts_r,
        'projected_score_crr':   proj_crr,
        'projected_score_momentum': proj_momentum,
        'momentum_rpo':          momentum_rpo,
        'wicket_pressure':       wkt_pressure,
    }


def predict(batting_team: str, bowling_team: str, venue: str,
            overs_completed: int, runs_scored: int,
            wickets_fallen: int, last_5_overs_runs: int) -> dict:

    arts = load_artifacts()
    model    = arts['model']
    le_bat   = arts['le_batting']
    le_bowl  = arts['le_bowling']
    le_ven   = arts['le_venue']
    features = arts['features']

    # Encode categoricals (handle unseen labels gracefully)
    def safe_encode(le, val):
        if val in le.classes_:
            return le.transform([val])[0]
        return 0  # fallback to first class

    bat_enc  = safe_encode(le_bat,  batting_team)
    bowl_enc = safe_encode(le_bowl, bowling_team)
    ven_enc  = safe_encode(le_ven,  venue)

    row = engineer_single({
        'overs_completed':    overs_completed,
        'runs_scored':        runs_scored,
        'wickets_fallen':     wickets_fallen,
        'last_5_overs_runs':  last_5_overs_runs,
    })

    row['batting_team_enc']  = bat_enc
    row['bowling_team_enc']  = bowl_enc
    row['venue_enc']         = ven_enc

    X = pd.DataFrame([row])[features]
    pred = float(model.predict(X)[0])

    # Confidence range ±8 runs
    margin = 8
    return {
        'predicted_score':  round(pred),
        'low':              round(pred - margin),
        'high':             round(pred + margin),
        'current_run_rate': row['current_run_rate'],
        'balls_remaining':  row['balls_remaining'],
    }


def get_teams():
    return load_artifacts()['teams']


def get_venues():
    return load_artifacts()['venues']
