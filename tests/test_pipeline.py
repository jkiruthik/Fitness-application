import sqlite3
import tempfile
import unittest
from pathlib import Path

from retention_app.pipeline import build_artifacts, load_data, train_logistic_regression


class PipelineTests(unittest.TestCase):
    def test_dataset_trains_and_writes_queryable_database(self):
        with tempfile.TemporaryDirectory() as directory:
            result = build_artifacts(output_dir=Path(directory))
            self.assertEqual(result["members"], 24)
            with sqlite3.connect(result["database"]) as connection:
                self.assertEqual(connection.execute("SELECT COUNT(*) FROM retention_predictions").fetchone()[0], 24)

    def test_model_outputs_probability_for_each_member(self):
        model, predictions = train_logistic_regression(load_data())
        self.assertEqual(set(model["coefficients"]), {"workouts_30d", "active_minutes_30d", "current_streak_days", "recovery_days_30d"})
        self.assertTrue(predictions.retention_probability.between(0, 1).all())


if __name__ == "__main__":
    unittest.main()
