import { createApp } from "./app";
import { config } from "./config/env";
import "./jobs/expenseReminder/worker";
import "./jobs/weeklyDigest/worker";
import { reconcileReminderSchedules, reconcileDigestSchedules } from "./jobs";

const app = createApp();

app.listen(config.PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`eBalance backend listening on port ${config.PORT} (${config.NODE_ENV})`);
});

reconcileReminderSchedules().catch((err) => {
  // eslint-disable-next-line no-console
  console.error("Failed to reconcile expense reminder schedules:", err);
});

reconcileDigestSchedules().catch((err) => {
  // eslint-disable-next-line no-console
  console.error("Failed to reconcile weekly digest schedules:", err);
});
