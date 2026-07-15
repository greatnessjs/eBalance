import { Queue } from "bullmq";
import type { ReminderPeriod } from "@prisma/client";
import { bullmqConnection } from "../../config/bullmq";

export type ExpenseReminderJobData = {
  userId: string;
  period: ReminderPeriod;
};

export const reminderQueue = new Queue<ExpenseReminderJobData, void, string>("expense-reminder", {
  connection: bullmqConnection,
});
