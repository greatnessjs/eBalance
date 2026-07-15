import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import type { ReminderPeriod } from "@prisma/client";

dayjs.extend(utc);
dayjs.extend(timezone);

type Window = { startHour: number; startMinute: number; endHour: number; endMinute: number };

export const REMINDER_PERIODS: ReminderPeriod[] = ["MORNING", "AFTERNOON", "EVENING"];

const WINDOWS: Record<ReminderPeriod, Window> = {
  MORNING: { startHour: 8, startMinute: 0, endHour: 11, endMinute: 0 },
  AFTERNOON: { startHour: 13, startMinute: 0, endHour: 15, endMinute: 59 },
  EVENING: { startHour: 22, startMinute: 0, endHour: 22, endMinute: 0 },
};

export const REMINDER_MESSAGES: Record<ReminderPeriod, { title: string; body: string }> = {
  MORNING: {
    title: "Start the day on track",
    body: "Log expenses right after you spend — waiting until later means forgotten purchases and a budget that doesn't match reality.",
  },
  AFTERNOON: {
    title: "Midday money check",
    body: "Small purchases add up fast. A quick log now keeps your budget accurate instead of guessing at the end of the day.",
  },
  EVENING: {
    title: "Before you sleep",
    body: "Expenses you don't log today are hard to remember tomorrow. Log them now to keep your financial health score accurate.",
  },
};

function randomMinuteOfDay(window: Window): number {
  const start = window.startHour * 60 + window.startMinute;
  const end = window.endHour * 60 + window.endMinute;
  if (start === end) return start;
  return start + Math.floor(Math.random() * (end - start + 1));
}

/**
 * Returns the next local-time instant (as a UTC Date) for the given period in the
 * given IANA timezone, rolling to tomorrow if today's slot has already passed `now`.
 */
export function pickTargetLocalTime(period: ReminderPeriod, tz: string, now: Date = new Date()): Date {
  const minuteOfDay = randomMinuteOfDay(WINDOWS[period]);
  const hour = Math.floor(minuteOfDay / 60);
  const minute = minuteOfDay % 60;

  const nowInTz = dayjs(now).tz(tz);
  let candidate = nowInTz.hour(hour).minute(minute).second(0).millisecond(0);
  if (candidate.isBefore(nowInTz)) {
    candidate = candidate.add(1, "day");
  }
  return candidate.toDate();
}

export function localDateString(tz: string, at: Date = new Date()): string {
  return dayjs(at).tz(tz).format("YYYY-MM-DD");
}

export function localStartOfDay(tz: string, at: Date = new Date()): Date {
  return dayjs(at).tz(tz).startOf("day").toDate();
}
