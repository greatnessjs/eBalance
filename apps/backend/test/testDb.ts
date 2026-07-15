import { prisma } from "../src/config/prisma";

/**
 * Truncates every app table between tests so integration tests stay
 * isolated without paying for a full migrate-reset per test.
 */
export async function resetDatabase() {
  const tables = [
    "CategoryCorrection",
    "BudgetNotification",
    "Budget",
    "Transaction",
    "RawSms",
    "FinancialHealthScoreSnapshot",
    "Category",
    "ExpenseReminderLog",
    "DeviceToken",
    "RefreshToken",
    "AuthCredential",
    "User",
  ];
  await prisma.$transaction(tables.map((table) => prisma.$executeRawUnsafe(`TRUNCATE TABLE "${table}" CASCADE`)));
}

export async function disconnectDb() {
  await prisma.$disconnect();
}
