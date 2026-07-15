import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

dayjs.extend(utc);
dayjs.extend(timezone);

/**
 * Returns the next Monday 9:00am local-time instant (as a UTC Date) in the
 * given IANA timezone, rolling to next week if this week's slot already passed.
 */
export function pickNextMondayNineAm(tz: string, now: Date = new Date()): Date {
  const nowInTz = dayjs(now).tz(tz);
  let candidate = nowInTz.day(1).hour(9).minute(0).second(0).millisecond(0);
  if (candidate.isBefore(nowInTz) || candidate.isSame(nowInTz)) {
    candidate = candidate.add(1, "week");
  }
  return candidate.toDate();
}
