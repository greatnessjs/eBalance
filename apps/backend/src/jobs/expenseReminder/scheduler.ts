import type { ReminderPeriod } from "@prisma/client";
import { prisma } from "../../config/prisma";
import { reminderQueue } from "./queue";
import { pickTargetLocalTime, REMINDER_PERIODS } from "./windows";

function jobId(userId: string, period: ReminderPeriod) {
  return `reminder:${userId}:${period}`;
}

export async function scheduleNextReminder(userId: string, period: ReminderPeriod) {
  const user = await prisma.user.findUnique({ where: { id: userId }, select: { timezone: true } });
  if (!user) return;

  const target = pickTargetLocalTime(period, user.timezone);
  const delay = Math.max(0, target.getTime() - Date.now());

  await reminderQueue.add(
    period,
    { userId, period },
    { jobId: jobId(userId, period), delay, removeOnComplete: true, removeOnFail: true }
  );
}

export async function scheduleAllPeriodsIfMissing(userId: string) {
  for (const period of REMINDER_PERIODS) {
    const existing = await reminderQueue.getJob(jobId(userId, period));
    if (existing) continue;
    await scheduleNextReminder(userId, period);
  }
}
