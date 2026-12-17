import React from "react";
import { View, Text, Pressable } from "react-native";
import { getEthiopianMonthName } from "../../calendar/months";
import { getLocalization } from "../../localization";
import { styles, type ResolvedTheme } from "./styles";
import type { CalendarType, EthiopianLocale } from "../../types";

export type DayRangePosition = "start" | "end" | "in-range" | "single" | "none";

export interface CalendarDayProps {
  dayNumber: number | null;
  year: number;
  month: number;
  calendarSystem?: CalendarType;
  isSelected: boolean;
  isToday: boolean;
  isDisabled: boolean;
  rangePosition?: DayRangePosition;
  /** Small label under the day number: the same day in the other calendar (e.g. "8" or "Tah 1"). */
  secondaryLabel?: string;
  /** Spoken description of the same day in the other calendar, appended to the label. */
  secondaryAccessibilityLabel?: string;
  onSelect: (day: number) => void;
  locale: EthiopianLocale;
  theme: ResolvedTheme;
  testID?: string;
}

export const CalendarDay: React.FC<CalendarDayProps> = React.memo(
  ({
    dayNumber,
    year,
    month,
    calendarSystem = "ethiopian",
    isSelected,
    isToday,
    isDisabled,
    rangePosition = "none",
    secondaryLabel,
    secondaryAccessibilityLabel,
    onSelect,
    locale,
    theme,
    testID,
  }) => {
    if (dayNumber === null) {
      return <View style={styles.dayCellWrapper} />;
    }

    const monthName =
      calendarSystem === "ethiopian"
        ? getEthiopianMonthName(month, locale)
        : (getLocalization(locale).gregorianMonths[month - 1] ?? "");
    const accessibilityLabel =
      `${dayNumber} ${monthName} ${year}` +
      (secondaryAccessibilityLabel ? `, ${secondaryAccessibilityLabel}` : "") +
      (isToday ? `, ${getLocalization(locale).today}` : "");

    const isRangeStart = rangePosition === "start";
    const isRangeEnd = rangePosition === "end";
    const isInRange = rangePosition === "in-range";
    const isEndpoint = isRangeStart || isRangeEnd || rangePosition === "single";
    const isFilled = isSelected || isEndpoint;

    const primaryColor = isDisabled
      ? theme.disabledTextColor
      : isEndpoint
        ? theme.rangeStartEndTextColor
        : isSelected
          ? theme.selectedDayTextColor
          : isInRange
            ? theme.rangeTextColor
            : isToday
              ? theme.todayTextColor
              : theme.textColor;
    const secondaryColor = isFilled && !isDisabled ? primaryColor : theme.mutedTextColor;

    return (
      <View style={styles.dayCellWrapper}>
        {/* Continuous band behind a selected range */}
        {(isRangeStart || isRangeEnd || isInRange) && (
          <View
            style={[
              isRangeStart
                ? styles.rangeBackgroundStart
                : isRangeEnd
                  ? styles.rangeBackgroundEnd
                  : styles.rangeBackgroundMiddle,
              { backgroundColor: theme.rangeBackgroundColor },
            ]}
          />
        )}

        <Pressable
          testID={testID ? `${testID}-day-${dayNumber}` : undefined}
          accessibilityRole="button"
          accessibilityLabel={accessibilityLabel}
          accessibilityState={{ selected: isFilled, disabled: isDisabled }}
          disabled={isDisabled}
          onPress={() => onSelect(dayNumber)}
          style={({ pressed }) => [
            styles.dayButton,
            secondaryLabel !== undefined && styles.dayButtonWithSecondary,
            isFilled && {
              backgroundColor: isEndpoint
                ? theme.rangeStartEndBackgroundColor
                : theme.selectedDayBackgroundColor,
            },
            !isFilled && pressed && { backgroundColor: theme.surfaceColor },
            isToday &&
              !isFilled && [styles.todayDayButton, { borderColor: theme.todayBorderColor }],
            isDisabled && { backgroundColor: theme.disabledBackgroundColor },
          ]}
        >
          <Text
            style={[
              styles.dayText,
              { color: primaryColor },
              (isFilled || isToday) && styles.dayTextStrong,
            ]}
          >
            {dayNumber}
          </Text>
          {secondaryLabel !== undefined && (
            <Text
              numberOfLines={1}
              style={[
                styles.daySecondaryText,
                { color: secondaryColor, opacity: isFilled && !isDisabled ? 0.85 : 1 },
              ]}
            >
              {secondaryLabel}
            </Text>
          )}
        </Pressable>
      </View>
    );
  },
);
