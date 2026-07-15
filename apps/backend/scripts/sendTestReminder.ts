import { reminderQueue } from "../src/jobs/expenseReminder/queue";

async function main() {
  const userId = process.argv[2];
  const period = (process.argv[3] ?? "MORNING") as "MORNING" | "AFTERNOON" | "EVENING";
  if (!userId) {
    console.error("Usage: tsx scripts/sendTestReminder.ts <userId> [MORNING|AFTERNOON|EVENING]");
    process.exit(1);
  }

  await reminderQueue.add(`test-${Date.now()}`, { userId, period }, { delay: 0 });
  console.log(`enqueued ${period} reminder for user ${userId}`);
  await reminderQueue.close();
}

main();
