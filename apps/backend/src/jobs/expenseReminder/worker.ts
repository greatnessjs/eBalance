import { Worker } from "bullmq";
import { Prisma } from "@prisma/client";
import { bullmqConnection } from "../../config/bullmq";
import { messaging } from "../../config/firebase";
import { prisma } from "../../config/prisma";
import { devicesRepository } from "../../modules/devices/devices.repository";
import { pushService } from "../../modules/devices/push.service";
import { transactionsRepository } from "../../modules/transactions/transactions.repository";
import type { ExpenseReminderJobData } from "./queue";
import { REMINDER_MESSAGES, localDateString, localStartOfDay } from "./windows";
import { scheduleNextReminder } from "./scheduler";

async function logResult(
  userId: string,
  period: ExpenseReminderJobData["period"],
  localDate: string,
  status: "SENT" | "SKIPPED" | "FAILED"
) {
  try {
    await prisma.expenseReminderLog.create({ data: { userId, period, localDate, status } });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
      return;
    }
    throw err;
  }
}

async function processReminder(data: ExpenseReminderJobData) {
  const { userId, period } = data;
  const user = await prisma.user.findUnique({ where: { id: userId }, select: { timezone: true } });

  if (!user) return;

  const localDate = localDateString(user.timezone);
  const alreadyLogged = await transactionsRepository.countSince(
    userId,
    "EXPENSE",
    localStartOfDay(user.timezone)
  );

  if (alreadyLogged > 0) {
    await logResult(userId, period, localDate, "SKIPPED");
  } else {
    const tokenCount = await devicesRepository.countTokensForUser(userId);
    if (tokenCount === 0 || !messaging) {
      await logResult(userId, period, localDate, "FAILED");
    } else {
      const { title, body } = REMINDER_MESSAGES[period];
      await pushService.sendToUser(userId, { title, body });
      await logResult(userId, period, localDate, "SENT");
    }
  }

  await scheduleNextReminder(userId, period);
}

export const expenseReminderWorker = new Worker<ExpenseReminderJobData, void, string>(
  "expense-reminder",
  async (job) => processReminder(job.data),
  { connection: bullmqConnection }
);

expenseReminderWorker.on("failed", (job, err) => {
  // eslint-disable-next-line no-console
  console.error(`Expense reminder job ${job?.id} failed:`, err.message);
});
