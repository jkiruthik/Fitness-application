# Prototype product recommendations

These recommendations are derived from the synthetic prototype analysis. They are prioritised as testable hypotheses, not proven causal findings.

| Priority | Recommendation | Behaviour targeted | Success metric | Suggested experiment |
| --- | --- | --- | --- | --- |
| P0 | Send a streak-recovery nudge after one missed active day. | Streak break and recovery | 7-day return rate; recovered streak rate | Randomise eligible users into nudge/control groups. |
| P0 | Add a personalised weekly-workout goal and progress reminder. | Workout frequency and completion consistency | Completed workouts per user; D30 active rate | Test a 3-workout goal against generic reminders. |
| P1 | Show a renewal-value reminder to subscribers approaching renewal. | Renewal intent | Renewal rate; cancellation rate | Trigger 7 and 2 days before renewal, with a control group. |
| P1 | Improve onboarding with a preferred session-time prompt. | Session timing and first-week habit formation | First-week completion rate | Compare personalised schedule prompts to standard onboarding. |

## Decision rule

Ship only experiments that produce a statistically credible improvement in the pre-agreed primary metric without a harmful effect on cancellation, complaints, or notification opt-out rate.

## Limitation

The current analysis uses fictional records. Re-run the pipeline with real governed data and validate each recommendation through an experiment before roadmap commitment.
