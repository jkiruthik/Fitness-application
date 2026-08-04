# Fitness Retention Intelligence

Deployment-ready Streamlit dashboard for identifying engagement behaviours associated with 90-day retention. The app uses only synthetic data and is not a causal decisioning system.

## Run locally

```bash
python -m venv .venv
. .venv/bin/activate
pip install -r requirements.txt
python -m retention_app.pipeline build
streamlit run app.py
```

## Deploy

Deploy with Streamlit Community Cloud (or another Python host) using `app.py` as the entry point. It uses `requirements.txt` and creates SQLite/model artifacts on first start.
