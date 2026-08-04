import json
import sqlite3

import pandas as pd
import streamlit as st

from retention_app.pipeline import DATABASE_PATH, OUTPUT_DIR, build_artifacts

st.set_page_config(page_title="Fitness Retention Intelligence", page_icon="🏃", layout="wide")


@st.cache_data
def read_data():
    if not DATABASE_PATH.exists():
        build_artifacts()
    with sqlite3.connect(DATABASE_PATH) as connection:
        members = pd.read_sql_query("SELECT * FROM member_retention", connection)
        predictions = pd.read_sql_query("SELECT * FROM retention_predictions", connection)
        plans = pd.read_sql_query("SELECT * FROM plan_summary", connection)
    model = json.loads((OUTPUT_DIR / "retention_model.json").read_text())
    return members.merge(predictions, on="user_id"), plans, model


def main():
    st.title("Fitness Retention Intelligence")
    st.caption("Identify engagement behaviours associated with 90-day retention using synthetic data.")
    members, plans, model = read_data()
    selected_plan = st.sidebar.selectbox("Membership plan", ["All plans", *sorted(members.plan.unique())])
    selected_segment = st.sidebar.selectbox("Retention segment", ["All segments", *sorted(members.risk_segment.unique())])
    filtered = members.copy()
    if selected_plan != "All plans":
        filtered = filtered[filtered.plan == selected_plan]
    if selected_segment != "All segments":
        filtered = filtered[filtered.risk_segment == selected_segment]
    if filtered.empty:
        st.warning("No members match these filters.")
        return
    first, second, third = st.columns(3)
    first.metric("90-day retention", f"{filtered.retained_90d.mean() * 100:.1f}%")
    second.metric("At-risk members", int((filtered.risk_segment == "At risk").sum()))
    third.metric("Average streak", f"{filtered.current_streak_days.mean():.1f} days")
    left, right = st.columns(2)
    with left:
        st.subheader("Engagement behaviours")
        labels = {"workouts_30d": "Workouts in 30 days", "active_minutes_30d": "Active minutes", "current_streak_days": "Current streak", "recovery_days_30d": "Recovery days"}
        drivers = pd.DataFrame({"Behaviour": [labels[key] for key in model["features"]], "Standardized model effect": [model["coefficients"][key] for key in model["features"]]}).sort_values("Standardized model effect", ascending=False)
        st.bar_chart(drivers.set_index("Behaviour"))
        st.caption("Positive effects are associated with higher predicted retention; this is not causal proof.")
    with right:
        st.subheader("Plan retention")
        st.dataframe(plans, hide_index=True, use_container_width=True)
    st.subheader("Member risk queue")
    queue = filtered.sort_values("retention_probability")[["user_id", "plan", "workouts_30d", "active_minutes_30d", "current_streak_days", "retention_probability", "risk_segment"]]
    st.dataframe(queue, hide_index=True, use_container_width=True)
    st.download_button("Download filtered risk queue", queue.to_csv(index=False), "retention_risk_queue.csv", "text/csv")


if __name__ == "__main__":
    main()
