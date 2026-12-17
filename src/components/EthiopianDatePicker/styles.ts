import { StyleSheet } from "react-native";
import { typography } from "../typography";
import type { EthiopianDatePickerTheme } from "../../types";

export type ResolvedTheme = Required<EthiopianDatePickerTheme>;

export const defaultTheme: ResolvedTheme = {
  primaryColor: "#01848a",
  textColor: "#111827",
  mutedTextColor: "#6B7280",
  backgroundColor: "#FFFFFF",
  surfaceColor: "#F3F4F6",
  selectedDayTextColor: "#FFFFFF",
  selectedDayBackgroundColor: "#01848a",
  todayTextColor: "#01848a",
  todayBorderColor: "#01848a",
  todayButtonTextColor: "#01848a",
  disabledTextColor: "#D1D5DB",
  disabledBackgroundColor: "transparent",
  borderColor: "#E5E7EB",
  headerTextColor: "#111827",
  weekdayTextColor: "#6B7280",
  confirmButtonColor: "#01848a",
  cancelButtonColor: "#6B7280",
  rangeBackgroundColor: "#E6F3F4",
  rangeTextColor: "#01565A",
  rangeStartEndBackgroundColor: "#01848a",
  rangeStartEndTextColor: "#FFFFFF",
  borderRadius: 16,
};

export function resolveTheme(customTheme?: EthiopianDatePickerTheme): ResolvedTheme {
  const primary = customTheme?.primaryColor ?? defaultTheme.primaryColor;
  return {
    ...defaultTheme,
    selectedDayBackgroundColor: primary,
    todayBorderColor: primary,
    todayTextColor: primary,
    todayButtonTextColor: primary,
    confirmButtonColor: primary,
    rangeStartEndBackgroundColor: primary,
    ...customTheme,
  };
}

export const styles = StyleSheet.create({
  container: {
    padding: 16,
    borderRadius: 16,
    width: "100%",
    maxWidth: 380,
    alignSelf: "center",
  },
  modalCalendarContainer: {
    padding: 0,
    maxWidth: "100%",
    backgroundColor: "transparent",
  },
  hidden: {
    opacity: 0,
  },

  // Selection header (selected date + Gregorian/Ethiopian switch)
  selectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    paddingBottom: 14,
    marginBottom: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  selectionHeaderCompact: {
    alignItems: "flex-end",
    marginBottom: 6,
  },
  selectionTextBlock: {
    flex: 1,
    minWidth: 0,
  },
  selectionPrimary: {
    ...typography.headline,
  },
  selectionSecondary: {
    ...typography.secondary,
    marginTop: 2,
  },
  calendarSwitch: {
    flexDirection: "row",
    padding: 3,
    borderRadius: 10,
  },
  calendarSwitchOption: {
    minHeight: 30,
    paddingHorizontal: 10,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
  },
  calendarSwitchOptionSelected: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 1,
  },
  calendarSwitchText: {
    ...typography.label,
  },

  // Month navigation
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  headerTitleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 10,
    flexShrink: 1,
  },
  headerTitle: {
    ...typography.subtitle,
  },
  headerChevronBox: {
    width: 20,
    height: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  headerChevron: {
    width: 10,
    height: 10,
    borderRightWidth: 2.5,
    borderBottomWidth: 2.5,
    borderRadius: 1,
  },
  headerNavButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  navArrow: {
    fontSize: 24,
    fontWeight: "500",
    lineHeight: 28,
    textAlign: "center",
    textAlignVertical: "center",
    includeFontPadding: false,
  },

  // Weekday row
  weekdayContainer: {
    flexDirection: "row",
    marginBottom: 4,
    width: "100%",
  },
  weekdayCell: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 6,
  },
  weekdayText: {
    ...typography.caption,
  },

  // Day grid
  grid: {
    width: "100%",
  },
  weekRow: {
    flexDirection: "row",
    width: "100%",
  },
  dayCellWrapper: {
    flex: 1,
    paddingVertical: 2,
    position: "relative",
  },
  rangeBackgroundStart: {
    position: "absolute",
    top: 2,
    bottom: 2,
    left: "50%",
    right: 0,
  },
  rangeBackgroundEnd: {
    position: "absolute",
    top: 2,
    bottom: 2,
    left: 0,
    right: "50%",
  },
  rangeBackgroundMiddle: {
    position: "absolute",
    top: 2,
    bottom: 2,
    left: 0,
    right: 0,
  },
  dayButton: {
    marginHorizontal: 2,
    minHeight: 40,
    paddingVertical: 4,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2,
  },
  dayText: {
    ...typography.body,
    fontVariant: ["tabular-nums"],
  },
  dayTextStrong: {
    ...typography.bodyStrong,
  },
  // Taller cell to fit the secondary date under the day number.
  dayButtonWithSecondary: {
    minHeight: 46,
  },
  daySecondaryText: {
    ...typography.micro,
    marginTop: 1,
    fontVariant: ["tabular-nums"],
  },
  // Kept for compatibility with custom compositions.
  selectedDayText: {
    ...typography.bodyStrong,
  },
  todayDayButton: {
    borderWidth: 1.5,
  },
  todayDayText: {
    ...typography.bodyStrong,
  },

  // Footer
  footer: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    marginTop: 10,
    paddingTop: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  todayButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginLeft: -12,
    borderRadius: 8,
  },
  todayButtonText: {
    ...typography.button,
  },

  // Month / year chooser
  selectorContainer: {
    paddingVertical: 4,
  },
  selectorTitle: {
    ...typography.label,
    marginBottom: 8,
    textAlign: "center",
  },
  monthsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 8,
  },
  monthButton: {
    width: "31.5%",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  monthButtonText: {
    ...typography.body,
  },
  yearControl: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  yearText: {
    ...typography.subtitle,
    fontVariant: ["tabular-nums"],
  },

  // Dialog
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.45)",
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  modalContent: {
    width: "100%",
    maxWidth: 400,
    borderRadius: 24,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 24,
    elevation: 8,
  },
  // Bottom sheet
  sheetOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.45)",
    justifyContent: "flex-end",
  },
  sheetContent: {
    width: "100%",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 20,
    paddingTop: 10,
    paddingBottom: 32,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 12,
  },
  sheetHandle: {
    width: 36,
    height: 5,
    borderRadius: 3,
    alignSelf: "center",
    marginBottom: 14,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  modalTitle: {
    ...typography.title,
  },
  modalActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: 8,
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  modalButton: {
    minWidth: 88,
    paddingVertical: 11,
    paddingHorizontal: 18,
    borderRadius: 12,
    alignItems: "center",
  },
  modalButtonText: {
    ...typography.button,
  },
});
