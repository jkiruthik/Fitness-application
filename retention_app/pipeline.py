from __future__ import annotations

import argparse
import json
import sqlite3
from pathlib import Path

import numpy as np
import pandas as pd

ROOT = Path(__file__).resolve().parents[1]
DATA_PATH = ROOT / "data" / "fitness_dummy_data.csv"
OUTPUT_DIR = ROOT / "artifacts"
DATABASE_PATH = OUTPUT_DIR / "fitness_retention.db"
FEATURES = ["workouts_30d", "active_minutes_30d", "current_streak_days", "recovery_days_30d"]
REQUIRED_COLUMNS = {"user_id", "signup_date", "plan", "renewal", "retained_90d", *FEATURES}


def load_data(path: Path = DATA_PATH) -> pd.DataFrame:
    frame = pd.read_csv(path, parse_dates=["signup_date"])
    missing = REQUIRED_COLUMNS.difference(frame.columns)
    if missing:
        raise ValueError(f"Dataset is missing columns: {', '.join(sorted(missing))}")
    if frame.user_id.duplicated().any() or not frame.retained_90d.isin([0, 1]).all():
        raise ValueError("user_id values must be unique and retained_90d must be 0 or 1")
    return frame


def train_logistic_regression(frame: pd.DataFrame) -> tuple[dict, pd.DataFrame]:
    x = frame[FEATURES].to_numpy(dtype=float)
    y = frame.retained_90d.to_numpy(dtype=float)
    mean, scale = x.mean(axis=0), x.std(axis=0)
    scale[scale == 0] = 1
    x = (x - mean) / scale
    x = np.c_[np.ones(len(x)), x]
    weights = np.zeros(x.shape[1])
    for _ in range(2500):
        probabilities = 1 / (1 + np.exp(-np.clip(x @ weights, -30, 30)))
        gradient = (x.T @ (probabilities - y)) / len(y)
        gradient[1:] += 0.02 * weights[1:]
        weights -= 0.12 * gradient
    probability = 1 / (1 + np.exp(-np.clip(x @ weights, -30, 30)))
    predictions = frame[["user_id"]].copy()
    predictions["retention_probability"] = probability.round(4)
    predictions["risk_segment"] = np.where(probability >= 0.65, "Likely retained", np.where(probability >= 0.4, "Watch", "At risk"))
    model = {"features": FEATURES, "means": mean.round(6).tolist(), "scales": scale.round(6).tolist(), "intercept": round(float(weights[0]), 6), "coefficients": {name: round(float(value), 6) for name, value in zip(FEATURES, weights[1:])}}
    return model, predictions


def build_artifacts(data_path: Path = DATA_PATH, output_dir: Path = OUTPUT_DIR) -> dict:
    output_dir.mkdir(exist_ok=True)
    frame = load_data(data_path)
    model, predictions = train_logistic_regression(frame)
    database_path = output_dir / "fitness_retention.db"
    with sqlite3.connect(database_path) as connection:
        frame.to_sql("member_retention", connection, if_exists="replace", index=False)
        predictions.to_sql("retention_predictions", connection, if_exists="replace", index=False)
        cohort_query = """
          SELECT plan, COUNT(*) AS members, ROUND(AVG(retained_90d) * 100, 1) AS retention_rate,
                 ROUND(AVG(workouts_30d), 1) AS avg_workouts, ROUND(AVG(current_streak_days), 1) AS avg_streak
          FROM member_retention GROUP BY plan ORDER BY retention_rate DESC
        """
        pd.read_sql_query(cohort_query, connection).to_sql("plan_summary", connection, if_exists="replace", index=False)
    (output_dir / "retention_model.json").write_text(json.dumps(model, indent=2))
    predictions.to_csv(output_dir / "member_predictions.csv", index=False)
    return {"members": len(frame), "retention_rate": round(float(frame.retained_90d.mean() * 100), 1), "database": str(database_path)}


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Build the fitness retention SQLite database and NumPy model.")
    parser.add_argument("command", choices=["build"])
    args = parser.parse_args()
    if args.command == "build":
        print(json.dumps(build_artifacts(), indent=2))
