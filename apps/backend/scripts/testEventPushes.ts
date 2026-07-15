import { smsService } from "../src/modules/sms/sms.service";
import { transactionsService } from "../src/modules/transactions/transactions.service";
import { digestQueue } from "../src/jobs/weeklyDigest/queue";
import { prisma } from "../src/config/prisma";

const USER_ID = process.argv[2];
const BILLS_CATEGORY_ID = process.argv[3];

async function main() {
  if (!USER_ID || !BILLS_CATEGORY_ID) {
    console.error("Usage: tsx scripts/testEventPushes.ts <userId> <billsCategoryId>");
    process.exit(1);
  }

  console.log("1) Ingesting a recognized bank SMS (expect 'Expense detected' push)...");
  const smsResult = await smsService.ingest(USER_ID, {
    rawText:
      "GTWorld Debit Alert!\nAcct:...1234\nAmt:NGN 5,000.00\nDesc:POS PURCHASE AMAZON\nDate:13-JUL-2026\nRef:TESTPUSH" +
      Date.now() +
      "\nBal:NGN 45,230.00",
    sender: "GTBank",
    receivedAt: new Date(),
  });
  console.log("   -> transaction:", smsResult.transaction?.id);

  console.log("2) Ingesting an unrecognized SMS (expect 'Couldn't read a bank message' push)...");
  const unrecognizedResult = await smsService.ingest(USER_ID, {
    rawText: "Hey, are we still on for lunch tomorrow?",
    sender: "+2348012345678",
    receivedAt: new Date(),
  });
  console.log("   -> rawSmsId:", unrecognizedResult.rawSmsId, "status:", unrecognizedResult.parseStatus);

  console.log("3) Creating a transaction crossing STARTED + FIFTY on the Bills budget...");
  const transaction = await transactionsService.create(USER_ID, {
    categoryId: BILLS_CATEGORY_ID,
    type: "EXPENSE",
    amount: 2_600_000, // NGN 26,000 -> 52% of a 50,000 budget
    currency: "NGN",
    description: "Test push - bills",
    sourceAccount: "BANK",
    occurredAt: new Date(),
    tags: [],
  });
  console.log("   -> transaction:", transaction.id);

  console.log("4) Enqueuing an immediate weekly digest job...");
  await digestQueue.add("digest", { userId: USER_ID }, { delay: 0 });

  console.log("Done. Watch the device for 4 pushes (allow a few seconds for the digest job).");
  await prisma.$disconnect();
  await digestQueue.close();
}

main();
