"""
T20 Cricket Score Prediction - Dataset Generator
Generates synthetic but realistic T20 match innings data
based on known T20 statistical patterns (IPL + International T20)
"""

import numpy as np
import pandas as pd
import os

np.random.seed(42)

# ─── Teams & Venues ─────────────────────────────────────────────────────────
IPL_TEAMS = [
    "Mumbai Indians", "Chennai Super Kings", "Royal Challengers Bangalore",
    "Kolkata Knight Riders", "Delhi Capitals", "Rajasthan Royals",
    "Sunrisers Hyderabad", "Punjab Kings", "Lucknow Super Giants",
    "Gujarat Titans"
]

INTL_TEAMS = [
    "India", "Australia", "England", "Pakistan", "South Africa",
    "New Zealand", "West Indies", "Sri Lanka", "Bangladesh", "Afghanistan"
]

ALL_TEAMS = IPL_TEAMS + INTL_TEAMS

VENUES = [
    "Wankhede Stadium", "Eden Gardens", "M. Chinnaswamy Stadium",
    "MA Chidambaram Stadium", "Narendra Modi Stadium", "Arun Jaitley Stadium",
    "Rajiv Gandhi International Stadium", "Punjab Cricket Association Stadium",
    "Sawai Mansingh Stadium", "DY Patil Stadium",
    "Lord's Cricket Ground", "MCG", "Sydney Cricket Ground",
    "Old Trafford", "The Oval", "National Stadium Karachi",
    "Gaddafi Stadium", "SuperSport Park", "Newlands",
    "Dubai International Cricket Stadium"
]

# Team batting strength (higher = more aggressive batting)
TEAM_STRENGTH = {t: np.random.uniform(0.85, 1.15) for t in ALL_TEAMS}
TEAM_STRENGTH["Mumbai Indians"] = 1.12
TEAM_STRENGTH["Royal Challengers Bangalore"] = 1.10
TEAM_STRENGTH["India"] = 1.08
TEAM_STRENGTH["Australia"] = 1.07
TEAM_STRENGTH["England"] = 1.06

# Venue scoring factor
VENUE_FACTOR = {v: np.random.uniform(0.90, 1.10) for v in VENUES}
VENUE_FACTOR["M. Chinnaswamy Stadium"] = 1.10  # high-scoring
VENUE_FACTOR["Wankhede Stadium"] = 1.08
VENUE_FACTOR["MA Chidambaram Stadium"] = 0.92  # slower pitch


def simulate_innings(batting_team, bowling_team, venue):
    """Simulate a full T20 innings ball-by-ball and return snapshots."""
    bat_str = TEAM_STRENGTH[batting_team]
    bowl_str = TEAM_STRENGTH[bowling_team]
    ven_fac = VENUE_FACTOR[venue]

    base_rpo = 8.2 * bat_str / bowl_str * ven_fac  # runs per over baseline

    records = []
    total_runs = 0
    wickets = 0
    last_5_runs = []

    for over in range(1, 21):
        if wickets >= 10:
            break

        # Phase modifiers
        if over <= 6:       phase_mult = 1.05  # Powerplay
        elif over <= 15:    phase_mult = 0.95  # Middle overs
        else:               phase_mult = 1.15  # Death overs

        over_runs = max(0, int(np.random.normal(base_rpo * phase_mult, 2.5)))
        over_wickets = np.random.choice([0, 1, 2], p=[0.68, 0.25, 0.07])

        wickets = min(wickets + over_wickets, 10)
        total_runs += over_runs
        last_5_runs.append(over_runs)
        if len(last_5_runs) > 5:
            last_5_runs.pop(0)

        crr = total_runs / over if over > 0 else 0
        l5r = sum(last_5_runs)

        if over < 20 and wickets < 10:
            records.append({
                "batting_team": batting_team,
                "bowling_team": bowling_team,
                "venue": venue,
                "overs_completed": over,
                "runs_scored": total_runs,
                "wickets_fallen": wickets,
                "current_run_rate": round(crr, 2),
                "last_5_overs_runs": l5r,
                "balls_remaining": (20 - over) * 6,
            })

    # Final score
    final_score = total_runs
    for r in records:
        r["final_score"] = final_score

    return records, final_score


def generate_dataset(n_matches=3000):
    all_records = []

    for _ in range(n_matches):
        teams = np.random.choice(ALL_TEAMS, size=2, replace=False)
        venue = np.random.choice(VENUES)
        records, _ = simulate_innings(teams[0], teams[1], venue)
        all_records.extend(records)

    df = pd.DataFrame(all_records)
    return df


if __name__ == "__main__":
    print("Generating T20 cricket dataset...")
    df = generate_dataset(n_matches=3000)
    print(f"Generated {len(df):,} records from 3,000 innings")
    print(f"Score range: {df['final_score'].min()} – {df['final_score'].max()}")
    print(f"Mean final score: {df['final_score'].mean():.1f}")

    os.makedirs("raw", exist_ok=True)
    df.to_csv("raw/t20_dataset.csv", index=False)
    print("Saved to data/raw/t20_dataset.csv")
    print(df.head())
