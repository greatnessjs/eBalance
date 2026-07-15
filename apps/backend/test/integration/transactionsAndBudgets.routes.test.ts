import request from "supertest";
import { createApp } from "../../src/app";
import { resetDatabase, disconnectDb } from "../testDb";
import { redis } from "../../src/config/redis";
import { prisma } from "../../src/config/prisma";
import { reminderQueue } from "../../src/jobs/expenseReminder/queue";
import { digestQueue } from "../../src/jobs/weeklyDigest/queue";

const app = createApp();

async function registerAndLogin(email: string) {
  const res = await request(app)
    .post("/api/v1/auth/register")
    .send({ email, password: "SuperSecret123", fullName: "Test User" });
  return res.body.tokens.accessToken as string;
}

beforeEach(async () => {
  await resetDatabase();
  await redis.flushdb();
});

afterAll(async () => {
  await disconnectDb();
  await redis.quit();
  await reminderQueue.close();
  await digestQueue.close();
});

describe("transactions + budgets", () => {
  it("creates a transaction, lists it, and reflects it in budget progress", async () => {
    const token = await registerAndLogin("budget-user@example.com");
    const auth = (req: request.Test) => req.set("Authorization", `Bearer ${token}`);

    const category = await prisma.category.create({
      data: { userId: null, name: "Test Food", type: "EXPENSE", isDefault: true },
    });

    const now = new Date();
    const upsertRes = await auth(request(app).put(`/api/v1/budgets/${category.id}`)).send({
      amount: 10000_00,
      month: now.getUTCMonth() + 1,
      year: now.getUTCFullYear(),
    });
    expect(upsertRes.status).toBe(200);

    const createRes = await auth(request(app).post("/api/v1/transactions")).send({
      categoryId: category.id,
      type: "EXPENSE",
      amount: 8_500_00,
      sourceAccount: "CASH",
      merchant: "Chicken Republic",
      occurredAt: now.toISOString(),
    });
    expect(createRes.status).toBe(201);

    const listRes = await auth(request(app).get("/api/v1/transactions"));
    expect(listRes.status).toBe(200);
    expect(listRes.body.items).toHaveLength(1);
    expect(listRes.body.items[0].merchant).toBe("Chicken Republic");

    const budgetsRes = await auth(request(app).get("/api/v1/budgets"));
    expect(budgetsRes.status).toBe(200);
    expect(budgetsRes.body.budgets).toHaveLength(1);
    expect(budgetsRes.body.budgets[0].spent).toBe(8_500_00);
    expect(budgetsRes.body.budgets[0].percentUsed).toBe(85);
    expect(budgetsRes.body.budgets[0].status).toBe("warning");

    // 85% crossed the 50 and 75 thresholds — both notifications should exist.
    const notificationsRes = await auth(
      request(app).get(`/api/v1/budgets/${upsertRes.body.budget.id}/notifications`)
    );
    const thresholds = notificationsRes.body.notifications.map((n: { threshold: string }) => n.threshold);
    expect(thresholds).toEqual(expect.arrayContaining(["FIFTY", "SEVENTY_FIVE"]));
    expect(thresholds).not.toEqual(expect.arrayContaining(["NINETY"]));
  });

  it("soft-deletes a transaction so it no longer appears in listings", async () => {
    const token = await registerAndLogin("delete-user@example.com");
    const auth = (req: request.Test) => req.set("Authorization", `Bearer ${token}`);

    const createRes = await auth(request(app).post("/api/v1/transactions")).send({
      type: "INCOME",
      amount: 50000_00,
      sourceAccount: "BANK",
      occurredAt: new Date().toISOString(),
    });

    const deleteRes = await auth(request(app).delete(`/api/v1/transactions/${createRes.body.transaction.id}`));
    expect(deleteRes.status).toBe(204);

    const listRes = await auth(request(app).get("/api/v1/transactions"));
    expect(listRes.body.items).toHaveLength(0);
  });
});
