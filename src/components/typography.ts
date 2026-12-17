import type { TextStyle } from "react-native";

/**
 * Shared type scale for the date and time pickers. Every text style spreads one of these roles,
 * so size and weight carry a consistent hierarchy: bold is reserved for the selected date, titles
 * and selected/today values; supporting text steps down in size and weight.
 */
export const typography = {
  /** Large time digits. */
  display: { fontSize: 40, fontWeight: "700", letterSpacing: -1 },
  /** Dialog / bottom sheet title. */
  title: { fontSize: 18, fontWeight: "700", letterSpacing: -0.2 },
  /** Selected date at the top of the date picker. */
  headline: { fontSize: 17, fontWeight: "700", letterSpacing: -0.2 },
  /** Section headings: "December 2026", the year in the month/year chooser. */
  subtitle: { fontSize: 16, fontWeight: "600" },
  /** Primary values: day numbers, month names, time chips. */
  body: { fontSize: 15, fontWeight: "500" },
  /** A selected or current value in a body-sized list. */
  bodyStrong: { fontSize: 15, fontWeight: "700" },
  /** Text buttons: Today, Cancel, Confirm. */
  button: { fontSize: 15, fontWeight: "600" },
  /** Supporting text under a headline (e.g. the date in the other calendar). */
  secondary: { fontSize: 13, fontWeight: "500" },
  /** Segmented controls and small buttons. */
  label: { fontSize: 13, fontWeight: "600" },
  /** Column headers and tick labels. */
  caption: { fontSize: 12, fontWeight: "500" },
  /** Small capitalised section labels (HOUR, MINUTE). */
  overline: { fontSize: 11, fontWeight: "600", letterSpacing: 0.8 },
  /** Tiny annotations (optional secondary date inside a day cell). */
  micro: { fontSize: 10, fontWeight: "500" },
} satisfies Record<string, TextStyle>;
