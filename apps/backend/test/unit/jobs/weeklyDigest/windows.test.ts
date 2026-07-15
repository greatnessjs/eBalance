import { pickNextMondayNineAm } from "../../../../src/jobs/weeklyDigest/windows";

describe("pickNextMondayNineAm", () => {
  const tz = "Africa/Lagos"; // UTC+1, no DST — deterministic for assertions

  it("rolls forward to the upcoming Monday from a midweek day", () => {
    const now = new Date("2026-07-15T04:00:00Z"); // Wednesday 05:00 local
    const target = pickNextMondayNineAm(tz, now);
    const local = new Date(target.getTime() + 60 * 60 * 1000);
    expect(local.getUTCDay()).toBe(1); // Monday
    expect(local.getUTCDate()).toBe(20);
    expect(local.getUTCHours()).toBe(9);
  });

  it("fires later today when it's already Monday before 9am local", () => {
    const now = new Date("2026-07-13T07:30:00Z"); // Monday 08:30 local
    const target = pickNextMondayNineAm(tz, now);
    const local = new Date(target.getTime() + 60 * 60 * 1000);
    expect(local.getUTCDate()).toBe(13);
    expect(local.getUTCHours()).toBe(9);
  });

  it("rolls to next week when it's Monday but past 9am local", () => {
    const now = new Date("2026-07-13T09:00:00Z"); // Monday 10:00 local
    const target = pickNextMondayNineAm(tz, now);
    const local = new Date(target.getTime() + 60 * 60 * 1000);
    expect(local.getUTCDate()).toBe(20);
    expect(local.getUTCHours()).toBe(9);
  });
});
