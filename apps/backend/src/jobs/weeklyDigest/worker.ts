import { Worker } from "bullmq";
import { bullmqConnection } from "../../config/bullmq";
import { prisma } from "../../config/prisma";
import { formatMoney } from "../../lib/money";
import { pushService } from "../../modules/devices/push.service";
import { dashboardService } from "../../modules/dashboard/dashboard.service";
import type { WeeklyDigestJobData } from "./queue";
import { scheduleNextDigest } from "./scheduler";

async function processDigest(data: WeeklyDigestJobData) {
  const { userId } = data;
  const user = await prisma.user.findUnique({ where: { id: userId }, select: { id: true } });

  if (user) {
    const summary = await dashboardService.summary(userId);
    const netLabel = formatMoney(summary.netCashFlow);
    const direction = summary.netCashFlow >= 0 ? "net gain" : "net spend";

    await pushService.sendToUser(userId, {
      title: "Your week in review",
      body: `${netLabel} ${direction} this month so far · Health score ${summary.financialHealthScore}.`,
      data: { type: "WEEKLY_DIGEST" },
    });
  }

  await scheduleNextDigest(userId);
}

export const weeklyDigestWorker = new Worker<WeeklyDigestJobData, void, string>(
  "weekly-digest",
  async (job) => processDigest(job.data),
  { connection: bullmqConnection }
);

weeklyDigestWorker.on("failed", (job, err) => {
  // eslint-disable-next-line no-console
  console.error(`Weekly digest job ${job?.id} failed:`, err.message);
});
