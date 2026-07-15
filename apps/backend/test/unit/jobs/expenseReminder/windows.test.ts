import { localDateString, localStartOfDay, pickTargetLocalTime } from "../../../../src/jobs/expenseReminder/windows";

describe("pickTargetLocalTime", () => {
  const tz = "Africa/Lagos"; // UTC+1, no DST — deterministic for assertions

  it("lands within the morning window (8:00-11:00 local)", () => {
    const now = new Date("2026-03-05T04:00:00Z"); // 05:00 local
    const target = pickTargetLocalTime("MORNING", tz, now);
    const localHour = new Date(target.getTime() + 60 * 60 * 1000).getUTCHours();
    expect(localHour).toBeGreaterThanOrEqual(8);
    expect(localHour).toBeLessThanOrEqual(11);
  });

  it("lands within the afternoon window (13:00-15:59 local)", () => {
    const now = new Date("2026-03-05T04:00:00Z");
    const target = pickTargetLocalTime("AFTERNOON", tz, now);
    const localHour = new Date(target.getTime() + 60 * 60 * 1000).getUTCHours();
    expect(localHour).toBeGreaterThanOrEqual(13);
    expect(localHour).toBeLessThanOrEqual(15);
  });

  it("is always exactly 22:00 local for the evening period", () => {
    const now = new Date("2026-03-05T04:00:00Z");
    const target = pickTargetLocalTime("EVENING", tz, now);
    const local = new Date(target.getTime() + 60 * 60 * 1000);
    expect(local.getUTCHours()).toBe(22);
    expect(local.getUTCMinutes()).toBe(0);
  });

  it("rolls to tomorrow when today's slot has already passed", () => {
    const now = new Date("2026-03-05T21:30:00Z"); // 22:30 local, past evening slot
    const target = pickTargetLocalTime("EVENING", tz, now);
    const local = new Date(target.getTime() + 60 * 60 * 1000);
    expect(local.getUTCDate()).toBe(6);
    expect(local.getUTCHours()).toBe(22);
  });
});

describe("localStartOfDay / localDateString", () => {
  const tz = "Africa/Lagos";

  it("computes local midnight for a given instant", () => {
    const at = new Date("2026-03-05T23:30:00Z"); // 00:30 local on the 6th
    expect(localDateString(tz, at)).toBe("2026-03-06");
    const startOfDay = localStartOfDay(tz, at);
    const local = new Date(startOfDay.getTime() + 60 * 60 * 1000);
    expect(local.getUTCHours()).toBe(0);
    expect(local.getUTCDate()).toBe(6);
  });
});
