import request from "supertest";
import { createApp } from "../../src/app";
import { resetDatabase, disconnectDb } from "../testDb";
import { redis } from "../../src/config/redis";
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

const gtbankDebitSms =
  "GTWorld Debit Alert!\nAcct:...1234\nAmt:NGN 5,000.00\nDesc:POS PURCHASE AMAZON\nDate:08-JUL-2026\nRef:000123456789\nBal:NGN 45,230.00";

describe("sms ingest", () => {
  it("parses a recognized bank SMS into a transaction", async () => {
    const token = await registerAndLogin("sms-user@example.com");
    const res = await request(app)
      .post("/api/v1/sms/ingest")
      .set("Authorization", `Bearer ${token}`)
      .send({ rawText: gtbankDebitSms, sender: "GTBank", receivedAt: new Date().toISOString() });

    expect(res.status).toBe(201);
    expect(res.body.parseStatus).toBe("PARSED");
    expect(res.body.transaction.amount).toBe(500000);
    expect(res.body.transaction.type).toBe("EXPENSE");
    expect(res.body.transaction.origin).toBe("SMS_IMPORT");
  });

  it("does not create a duplicate transaction when the same SMS is ingested twice", async () => {
    const token = await registerAndLogin("sms-dedup@example.com");
    const auth = (req: request.Test) => req.set("Authorization", `Bearer ${token}`);
    const payload = { rawText: gtbankDebitSms, sender: "GTBank", receivedAt: new Date().toISOString() };

    const first = await auth(request(app).post("/api/v1/sms/ingest")).send(payload);
    const second = await auth(request(app).post("/api/v1/sms/ingest")).send(payload);

    expect(first.body.transaction.id).toBe(second.body.transaction.id);
    expect(second.body.alreadyImported).toBe(true);

    const listRes = await auth(request(app).get("/api/v1/transactions"));
    expect(listRes.body.items).toHaveLength(1);
  });

  it("marks an unrecognized message for manual review instead of failing", async () => {
    const token = await registerAndLogin("sms-unrecognized@example.com");
    const auth = (req: request.Test) => req.set("Authorization", `Bearer ${token}`);

    const res = await auth(request(app).post("/api/v1/sms/ingest")).send({
      rawText: "Hey are we still on for lunch?",
      sender: "+2348012345678",
      receivedAt: new Date().toISOString(),
    });
    expect(res.status).toBe(202);
    expect(res.body.parseStatus).toBe("UNRECOGNIZED");
    expect(res.body.transaction).toBeNull();

    const unrecognizedRes = await auth(request(app).get("/api/v1/sms/unrecognized"));
    expect(unrecognizedRes.body.items).toHaveLength(1);
  });
});
