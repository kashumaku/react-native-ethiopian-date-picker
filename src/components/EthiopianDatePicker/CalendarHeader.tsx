import React from "react";
import { View, Text, Pressable } from "react-native";
import { getEthiopianMonthName } from "../../calendar/months";
import { getLocalization } from "../../localization";
import { styles, type ResolvedTheme } from "./styles";
import type { CalendarType, EthiopianLocale } from "../../types";

export interface CalendarHeaderProps {
  year: number;
  month: number;
  calendarSystem: CalendarType;
  /**
   * @deprecated The calendar switch moved to the selection header; this prop is ignored and kept
   * only for compatibility with custom compositions.
   */
  onCalendarSystemChange?: (calendar: CalendarType) => void;
  locale: EthiopianLocale;
  theme: ResolvedTheme;
  onPreviousMonth: () => void;
  onNextMonth: () => void;
  onToggleMonthYearSelector: () => void;
  isMonthYearSelectorOpen: boolean;
  disabled?: boolean;
  testID?: string;
}

/** Month navigation row: « on the left, "December 2026 ▾" centered (opens the month/year chooser), » on the right. */
export const CalendarHeader: React.FC<CalendarHeaderProps> = React.memo(
  ({
    year,
    month,
    calendarSystem,
    locale,
    theme,
    onPreviousMonth,
    onNextMonth,
    onToggleMonthYearSelector,
    isMonthYearSelectorOpen,
    disabled = false,
    testID,
  }) => {
    const dict = getLocalization(locale);
    const monthName =
      calendarSystem === "ethiopian"
        ? getEthiopianMonthName(month, locale)
        : (dict.gregorianMonths[month - 1] ?? "");

    const navButton = (direction: "prev" | "next") => (
      <Pressable
        testID={testID ? `${testID}-${direction}-month` : undefined}
        accessibilityRole="button"
        accessibilityLabel={direction === "prev" ? dict.previousMonth : dict.nextMonth}
        disabled={disabled || isMonthYearSelectorOpen}
        onPress={direction === "prev" ? onPreviousMonth : onNextMonth}
        hitSlop={4}
        style={({ pressed }) => [
          styles.headerNavButton,
          { backgroundColor: pressed ? theme.surfaceColor : "transparent" },
          isMonthYearSelectorOpen && styles.hidden,
        ]}
      >
        <Text style={[styles.navArrow, { color: theme.primaryColor }]}>
          {direction === "prev" ? "«" : "»"}
        </Text>
      </Pressable>
    );

    return (
      <View style={styles.header}>
        {navButton("prev")}

        <Pressable
          testID={testID ? `${testID}-toggle-selector` : undefined}
          accessibilityRole="button"
          accessibilityLabel={`${monthName} ${year}, select month and year`}
          accessibilityState={{ expanded: isMonthYearSelectorOpen }}
          disabled={disabled}
          onPress={onToggleMonthYearSelector}
          style={({ pressed }) => [
            styles.headerTitleContainer,
            {
              backgroundColor:
                pressed || isMonthYearSelectorOpen ? theme.surfaceColor : "transparent",
            },
          ]}
        >
          <Text style={[styles.headerTitle, { color: theme.headerTextColor }]}>
            {monthName} {year}
          </Text>
          {/* Drawn chevron (two bordered edges of a rotated square): same size on every platform. */}
          <View style={styles.headerChevronBox} pointerEvents="none">
            <View
              testID={testID ? `${testID}-selector-chevron` : undefined}
              style={[
                styles.headerChevron,
                {
                  borderColor: theme.primaryColor,
                  transform: [
                    { translateY: isMonthYearSelectorOpen ? 2 : -2 },
                    { rotate: isMonthYearSelectorOpen ? "-135deg" : "45deg" },
                  ],
                },
              ]}
            />
          </View>
        </Pressable>

        {navButton("next")}
      </View>
    );
  },
);
