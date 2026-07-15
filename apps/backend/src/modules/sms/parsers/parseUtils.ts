import { SmsParseError } from "./bankParser.interface";

const MONTHS: Record<string, number> = {
  jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5,
  jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11,
};

/** "12,500.00" | "N12,500" | "NGN 12,500.00" -> 1250000 (kobo) */
export function parseAmountToKobo(raw: string): number {
  const cleaned = raw.replace(/,/g, "").trim();
  const value = Number.parseFloat(cleaned);
  if (Number.isNaN(value)) {
    throw new SmsParseError(`Could not parse amount from "${raw}"`);
  }
  return Math.round(value * 100);
}

/**
 * Parses the handful of date(+time) formats Nigerian bank SMS alerts use:
 *  - DD-MM-YYYY / DD/MM/YYYY [HH:mm[:ss]]
 *  - DD-MMM-YYYY (e.g. 08-JUL-2026)
 *  - YYYY-MM-DD
 * Falls back to `receivedAt` (the device/client-reported receipt time) when
 * the bank omits an explicit date, which is common on some alert variants.
 */
export function parseFlexibleDate(dateStr: string | undefined, timeStr: string | undefined, receivedAt: Date): Date {
  if (!dateStr) return receivedAt;

  let year: number, month: number, day: number;

  const dmyNumeric = /^(\d{1,2})[-/](\d{1,2})[-/](\d{2,4})$/.exec(dateStr);
  const dmyMonthName = /^(\d{1,2})[-\s]([A-Za-z]{3})[-\s](\d{2,4})$/.exec(dateStr);
  const ymd = /^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/.exec(dateStr);

  if (dmyMonthName) {
    day = Number(dmyMonthName[1]);
    month = MONTHS[dmyMonthName[2].toLowerCase()];
    year = normalizeYear(Number(dmyMonthName[3]));
  } else if (ymd) {
    year = normalizeYear(Number(ymd[1]));
    month = Number(ymd[2]) - 1;
    day = Number(ymd[3]);
  } else if (dmyNumeric) {
    day = Number(dmyNumeric[1]);
    month = Number(dmyNumeric[2]) - 1;
    year = normalizeYear(Number(dmyNumeric[3]));
  } else {
    throw new SmsParseError(`Could not parse date from "${dateStr}"`);
  }

  let hours = 0, minutes = 0, seconds = 0;
  if (timeStr) {
    const timeMatch = /^(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?$/i.exec(timeStr.trim());
    if (timeMatch) {
      hours = Number(timeMatch[1]);
      minutes = Number(timeMatch[2]);
      seconds = timeMatch[3] ? Number(timeMatch[3]) : 0;
      const meridiem = timeMatch[4]?.toUpperCase();
      if (meridiem === "PM" && hours < 12) hours += 12;
      if (meridiem === "AM" && hours === 12) hours = 0;
    }
  }

  return new Date(Date.UTC(year, month, day, hours, minutes, seconds));
}

function normalizeYear(year: number): number {
  if (year < 100) return year + 2000;
  return year;
}
