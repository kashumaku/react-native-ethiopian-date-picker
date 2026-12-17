import { toEthiopian } from "../../conversion/gregorianToEthiopian";
import { getLocalization } from "../../localization";
import type { CalendarType, EthiopianLocale } from "../../types";

/** Day/month/year of a Gregorian Date in the given calendar, with localized month names. */
export interface CalendarDateParts {
  day: number;
  month: number;
  year: number;
  monthName: string;
  shortMonthName: string;
  shortWeekday: string;
}

/**
 * Splits a Gregorian Date into parts for display in `calendar`.
 * Gregorian labels are always English (the picker shows Gregorian mode in English).
 */
export function getCalendarDateParts(
  date: Date,
  calendar: CalendarType,
  locale: EthiopianLocale,
): CalendarDateParts {
  const dict = getLocalization(calendar === "gregorian" ? "en" : locale);
  const shortWeekday = dict.shortWeekdays[date.getDay()] ?? "";
  if (calendar === "ethiopian") {
    const eth = toEthiopian(date);
    return {
      ...eth,
      monthName: dict.months[eth.month - 1] ?? "",
      shortMonthName: dict.shortMonths[eth.month - 1] ?? "",
      shortWeekday,
    };
  }
  const month = date.getMonth() + 1;
  return {
    day: date.getDate(),
    month,
    year: date.getFullYear(),
    monthName: dict.gregorianMonths[month - 1] ?? "",
    shortMonthName: dict.gregorianShortMonths[month - 1] ?? "",
    shortWeekday,
  };
}

/** "Thu, Dec 17, 2026" / "ሐሙ, ታኅ 8, 2019". */
export function formatHeadlineDate(
  date: Date,
  calendar: CalendarType,
  locale: EthiopianLocale,
): string {
  const p = getCalendarDateParts(date, calendar, locale);
  return `${p.shortWeekday}, ${p.shortMonthName} ${p.day}, ${p.year}`;
}

/**
 * Compact range label: "Dec 17 – 24, 2026", "Dec 28 – Jan 3, 2027", "Dec 30, 2026 – Jan 2, 2027".
 * While the end is not chosen yet, only the start is shown: "Dec 17, 2026".
 */
export function formatHeadlineRange(
  start: Date,
  end: Date | null,
  calendar: CalendarType,
  locale: EthiopianLocale,
): string {
  const a = getCalendarDateParts(start, calendar, locale);
  if (!end) return `${a.shortMonthName} ${a.day}, ${a.year}`;
  const b = getCalendarDateParts(end, calendar, locale);
  if (a.year !== b.year) {
    return `${a.shortMonthName} ${a.day}, ${a.year} – ${b.shortMonthName} ${b.day}, ${b.year}`;
  }
  if (a.month !== b.month) {
    return `${a.shortMonthName} ${a.day} – ${b.shortMonthName} ${b.day}, ${b.year}`;
  }
  if (a.day !== b.day) return `${a.shortMonthName} ${a.day} – ${b.day}, ${b.year}`;
  return `${a.shortMonthName} ${a.day}, ${a.year}`;
}

/** The calendar that is not `calendar`. */
export function otherCalendar(calendar: CalendarType): CalendarType {
  return calendar === "ethiopian" ? "gregorian" : "ethiopian";
}
