# Activity Tracking & Heatmap Rules
- `DailyActivity` stores UTC dates (`activityDate`) with `problemsSolved`, `lessonsDone`, and `minutesSpent`.
- Intensity levels `0–4` are derived deterministically from real recorded actions; missing dates are never fabricated.
- `UserStreak` tracks `currentStreak`, `longestStreak`, and `lastActiveDate`.
