import type { EthiopianTime, EthiopianTimePeriod } from "../types";

/**
 * Converts a Gregorian 24h hour (0-23) to Ethiopian 12-hour solar cycle hour (1-12)
 * and its traditional time period.
 */
export function gregorianToEthiopianTime(hours: number, minutes: number): {
  hours: number;
  minutes: number;
  period: EthiopianTimePeriod;
} {
  const normHours = ((hours % 24) + 24) % 24;
  const ethHour = (normHours + 6) % 12 === 0 ? 12 : (normHours + 6) % 12;

  let period: EthiopianTimePeriod;
  if (normHours >= 6 && normHours < 12) {
    period = "morning";
  } else if (normHours >= 12 && normHours < 18) {
    period = "afternoon";
  } else if (normHours >= 18 && normHours < 24) {
    period = "evening";
  } else {
    period = "night";
  }

  return {
    hours: ethHour,
    minutes,
    period,
  };
}

/** First Gregorian hour (24h) of each Ethiopian time period; each period spans six hours. */
const PERIOD_START_HOUR: Record<EthiopianTimePeriod, number> = {
  night: 0, // 6–11 ሰዓት ሌሊት   = 00:00–05:59
  morning: 6, // 12, 1–5 ሰዓት ጠዋት = 06:00–11:59
  afternoon: 12, // 6–11 ሰዓት ከሰዓት = 12:00–17:59
  evening: 18, // 12, 1–5 ሰዓት ማታ  = 18:00–23:59
};

/**
 * Converts an Ethiopian 12-hour solar cycle hour and period back to Gregorian 24-hour time.
 * Exact inverse of {@link gregorianToEthiopianTime} (e.g. 6 afternoon -> 12:00, 6 night -> 00:00).
 * An hour that doesn't occur in the given period keeps its position within that period
 * (e.g. 3 afternoon -> 15:00), so the result always lies inside the requested period.
 */
export function ethiopianToGregorianTime(
  hours: number,
  minutes: number,
  period: EthiopianTimePeriod,
): EthiopianTime {
  const offsetInPeriod = ((hours % 6) + 6) % 6;
  return {
    hours: (PERIOD_START_HOUR[period] ?? 0) + offsetInPeriod,
    minutes,
  };
}

/**
 * Returns the localized name for an Ethiopian time period.
 */
export function getTimePeriodName(
  period: EthiopianTimePeriod,
  locale: "en" | "am" = "en",
): string {
  const PERIODS: Record<EthiopianTimePeriod, { en: string; am: string }> = {
    morning: { en: "Morning", am: "ጠዋት" },
    afternoon: { en: "Afternoon", am: "ከሰዓት" },
    evening: { en: "Evening", am: "ማታ" },
    night: { en: "Night", am: "ሌሊት" },
  };

  return PERIODS[period]?.[locale] ?? period;
}
