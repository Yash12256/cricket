"""
T20 Cricket Score Prediction - Model Training Script
Uses XGBoost Regressor with feature engineering for T20 match score prediction
"""

import numpy as np
import pandas as pd
import pickle
import os
import sys
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import mean_squared_error, mean_absolute_error, r2_score
from xgboost import XGBRegressor

# Add parent dir to path so we can import from data/
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'data'))

DATASET_PATH = os.path.join(os.path.dirname(__file__), '..', 'data', 'raw', 't20_dataset.csv')
MODEL_DIR    = os.path.dirname(__file__)


# ─── Feature Engineering ─────────────────────────────────────────────────────
def engineer_features(df: pd.DataFrame) -> pd.DataFrame:
    df = df.copy()

    # Over phase: 1=Powerplay, 2=Middle, 3=Death
    df['phase'] = pd.cut(df['overs_completed'],
                         bins=[0, 6, 15, 20],
                         labels=[1, 2, 3]).astype(int)

    # Wickets pressure: wickets left
    df['wickets_remaining'] = 10 - df['wickets_fallen']

    # Projected score using current run rate
    df['projected_score_crr'] = df['current_run_rate'] * 20

    # Momentum-adjusted projected score
    df['momentum_rpo'] = df['last_5_overs_runs'] / 5.0
    df['projected_score_momentum'] = (
        df['runs_scored'] + df['momentum_rpo'] * (20 - df['overs_completed'])
    )

    # Run rate in balls remaining
    df['balls_remaining'] = (20 - df['overs_completed']) * 6

    # Wicket impact: fewer wickets = more aggressive
    df['wicket_pressure'] = df['wickets_fallen'] / (df['overs_completed'] + 1)

    return df


# ─── Load & Prepare Data ─────────────────────────────────────────────────────
def load_data():
    if not os.path.exists(DATASET_PATH):
        print("Dataset not found. Generating now...")
        import subprocess
        gen_script = os.path.join(os.path.dirname(__file__), '..', 'data', 'generate_dataset.py')
        subprocess.run([sys.executable, gen_script], cwd=os.path.join(os.path.dirname(__file__), '..', 'data'))

    df = pd.read_csv(DATASET_PATH)
    print(f"Loaded {len(df):,} records | Score range: {df['final_score'].min()}–{df['final_score'].max()}")
    return df


def prepare_data(df: pd.DataFrame):
    df = engineer_features(df)

    # Label encode categorical columns
    le_bat  = LabelEncoder()
    le_bowl = LabelEncoder()
    le_ven  = LabelEncoder()

    df['batting_team_enc']  = le_bat.fit_transform(df['batting_team'])
    df['bowling_team_enc']  = le_bowl.fit_transform(df['bowling_team'])
    df['venue_enc']         = le_ven.fit_transform(df['venue'])

    FEATURES = [
        'batting_team_enc', 'bowling_team_enc', 'venue_enc',
        'overs_completed', 'runs_scored', 'wickets_fallen',
        'current_run_rate', 'last_5_overs_runs', 'balls_remaining',
        'phase', 'wickets_remaining', 'projected_score_crr',
        'projected_score_momentum', 'momentum_rpo', 'wicket_pressure'
    ]

    X = df[FEATURES]
    y = df['final_score']

    return X, y, le_bat, le_bowl, le_ven, FEATURES


# ─── Train Model ─────────────────────────────────────────────────────────────
def train(X, y):
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42
    )

    model = XGBRegressor(
        n_estimators=500,
        max_depth=6,
        learning_rate=0.05,
        subsample=0.8,
        colsample_bytree=0.8,
        reg_alpha=0.1,
        reg_lambda=1.0,
        random_state=42,
        n_jobs=-1,
        verbosity=0
    )

    print("Training XGBoost model...")
    model.fit(
        X_train, y_train,
        eval_set=[(X_test, y_test)],
        verbose=50
    )

    # Evaluate
    preds = model.predict(X_test)
    rmse  = np.sqrt(mean_squared_error(y_test, preds))
    mae   = mean_absolute_error(y_test, preds)
    r2    = r2_score(y_test, preds)

    print("\n" + "="*40)
    print("  MODEL EVALUATION RESULTS")
    print("="*40)
    print(f"  RMSE : {rmse:.2f} runs")
    print(f"  MAE  : {mae:.2f}  runs")
    print(f"  R²   : {r2:.4f}")
    print("="*40 + "\n")

    return model


# ─── Save Artifacts ───────────────────────────────────────────────────────────
def save_artifacts(model, le_bat, le_bowl, le_ven, features):
    artifacts = {
        'model':       model,
        'le_batting':  le_bat,
        'le_bowling':  le_bowl,
        'le_venue':    le_ven,
        'features':    features,
        'teams':       list(le_bat.classes_),
        'venues':      list(le_ven.classes_),
    }
    path = os.path.join(MODEL_DIR, 'cricket_model.pkl')
    with open(path, 'wb') as f:
        pickle.dump(artifacts, f)
    print(f"Model saved -> {path}")


# ─── Main ────────────────────────────────────────────────────────────────────
if __name__ == '__main__':
    df             = load_data()
    X, y, le_bat, le_bowl, le_ven, features = prepare_data(df)
    model          = train(X, y)
    save_artifacts(model, le_bat, le_bowl, le_ven, features)
    print("Training complete!")
