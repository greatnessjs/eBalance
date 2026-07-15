import { prisma } from "../../config/prisma";
import { digestQueue } from "./queue";
import { pickNextMondayNineAm } from "./windows";

function jobId(userId: string) {
  return `digest:${userId}`;
}

export async function scheduleNextDigest(userId: string) {
  const user = await prisma.user.findUnique({ where: { id: userId }, select: { timezone: true } });
  if (!user) return;

  const target = pickNextMondayNineAm(user.timezone);
  const delay = Math.max(0, target.getTime() - Date.now());

  await digestQueue.add(
    "digest",
    { userId },
    { jobId: jobId(userId), delay, removeOnComplete: true, removeOnFail: true }
  );
}

export async function scheduleDigestIfMissing(userId: string) {
  const existing = await digestQueue.getJob(jobId(userId));
  if (existing) return;
  await scheduleNextDigest(userId);
}
