export const retentionOverview = {
  d30Retention: "58.3%",
  renewalRate: "58.3%",
  holdoutAuc: "1.000",
};

export const cohortRetention = [
  { month: "Apr", rate: 50.0 },
  { month: "May", rate: 50.0 },
  { month: "Jun", rate: 60.0 },
  { month: "Jul", rate: 66.7 },
];

export const retentionDrivers = [
  { name: "Completion rate ≥ 80%", lift: "+41.7pp", direction: "positive" },
  { name: "Completed 3+ workouts", lift: "+41.7pp", direction: "positive" },
  { name: "Current streak ≥ 7 days", lift: "+41.7pp", direction: "positive" },
  { name: "Used discount", lift: "-29.8pp", direction: "negative" },
];

export const productRecommendations = [
  { priority: "P0", title: "Streak-recovery nudge", metric: "7-day return rate" },
  { priority: "P0", title: "Weekly workout-goal reminder", metric: "D30 active rate" },
  { priority: "P1", title: "Renewal-value reminder", metric: "Renewal rate" },
];
