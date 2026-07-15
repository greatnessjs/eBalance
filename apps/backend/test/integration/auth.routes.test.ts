import request from "supertest";
import { createApp } from "../../src/app";
import { resetDatabase, disconnectDb } from "../testDb";
import { redis } from "../../src/config/redis";
import { reminderQueue } from "../../src/jobs/expenseReminder/queue";
import { digestQueue } from "../../src/jobs/weeklyDigest/queue";

const app = createApp();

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

describe("auth flow", () => {
  const credentials = { email: "jane@example.com", password: "SuperSecret123", fullName: "Jane Doe" };

  it("registers, logs in, refreshes (rotating the token), and rejects reuse of the old refresh token", async () => {
    const registerRes = await request(app).post("/api/v1/auth/register").send(credentials);
    expect(registerRes.status).toBe(201);
    expect(registerRes.body.user.email).toBe(credentials.email);
    const firstRefreshToken = registerRes.body.tokens.refreshToken;

    const meRes = await request(app)
      .get("/api/v1/auth/me")
      .set("Authorization", `Bearer ${registerRes.body.tokens.accessToken}`);
    expect(meRes.status).toBe(200);
    expect(meRes.body.user.email).toBe(credentials.email);

    const loginRes = await request(app)
      .post("/api/v1/auth/login")
      .send({ email: credentials.email, password: credentials.password });
    expect(loginRes.status).toBe(200);

    const refreshRes = await request(app)
      .post("/api/v1/auth/refresh")
      .send({ refreshToken: firstRefreshToken });
    expect(refreshRes.status).toBe(200);
    expect(refreshRes.body.tokens.refreshToken).not.toBe(firstRefreshToken);

    // Reusing the now-revoked (rotated-out) refresh token must fail and
    // revoke the whole chain — this is the theft-detection path.
    const reuseRes = await request(app)
      .post("/api/v1/auth/refresh")
      .send({ refreshToken: firstRefreshToken });
    expect(reuseRes.status).toBe(401);
    expect(reuseRes.body.error.code).toBe("REFRESH_TOKEN_REUSE");

    // Because reuse revoked the chain, even the freshly-issued token is now dead.
    const secondRefreshToken = refreshRes.body.tokens.refreshToken;
    const deadTokenRes = await request(app)
      .post("/api/v1/auth/refresh")
      .send({ refreshToken: secondRefreshToken });
    expect(deadTokenRes.status).toBe(401);
  });

  it("rejects duplicate registration for the same email", async () => {
    await request(app).post("/api/v1/auth/register").send(credentials);
    const secondRes = await request(app).post("/api/v1/auth/register").send(credentials);
    expect(secondRes.status).toBe(409);
    expect(secondRes.body.error.code).toBe("EMAIL_TAKEN");
  });

  it("rejects login with a wrong password", async () => {
    await request(app).post("/api/v1/auth/register").send(credentials);
    const res = await request(app)
      .post("/api/v1/auth/login")
      .send({ email: credentials.email, password: "wrong-password" });
    expect(res.status).toBe(401);
  });

  it("rejects requests to protected routes without a token", async () => {
    const res = await request(app).get("/api/v1/auth/me");
    expect(res.status).toBe(401);
  });
});
