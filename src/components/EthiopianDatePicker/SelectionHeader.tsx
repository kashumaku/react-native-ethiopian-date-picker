import React from "react";
import { View, Text, Pressable } from "react-native";
import { getLocalization } from "../../localization";
import { formatHeadlineDate, formatHeadlineRange, otherCalendar } from "./dateLabels";
import { styles, type ResolvedTheme } from "./styles";
import type { CalendarType, EthiopianDateRange, EthiopianLocale } from "../../types";

export interface SelectionHeaderProps {
  calendarSystem: CalendarType;
  onCalendarSystemChange: (calendar: CalendarType) => void;
  selectionType: "single" | "range";
  selectedDate: Date | null;
  selectedRange: EthiopianDateRange | null;
  /** Locale for Ethiopian labels (Gregorian labels are always English). */
  locale: EthiopianLocale;
  theme: ResolvedTheme;
  /** Show the selection headline; when false only the calendar switch is rendered. */
  showSelection?: boolean;
  disabled?: boolean;
  testID?: string;
}

const isValid = (d: Date | null | undefined): d is Date => d instanceof Date && !isNaN(d.getTime());

/**
 * Top of the date picker: the current selection in the active calendar (large) and in the other
 * calendar (small), plus a Gregorian/Ethiopian switch.
 */
export const SelectionHeader: React.FC<SelectionHeaderProps> = React.memo(
  ({
    calendarSystem,
    onCalendarSystemChange,
    selectionType,
    selectedDate,
    selectedRange,
    locale,
    theme,
    showSelection = true,
    disabled = false,
    testID,
  }) => {
    const dict = getLocalization(locale);
    const secondary = otherCalendar(calendarSystem);

    let primary = "";
    let secondaryText = "";
    if (selectionType === "range") {
      const start = isValid(selectedRange?.startDate) ? selectedRange.startDate : null;
      const end = isValid(selectedRange?.endDate) ? selectedRange.endDate : null;
      if (start) {
        primary = formatHeadlineRange(start, end, calendarSystem, locale);
        secondaryText = formatHeadlineRange(start, end, secondary, locale);
      }
    } else if (isValid(selectedDate)) {
      primary = formatHeadlineDate(selectedDate, calendarSystem, locale);
      secondaryText = formatHeadlineDate(selectedDate, secondary, locale);
    }

    const calendarName = (system: CalendarType) =>
      locale === "am"
        ? system === "ethiopian"
          ? "ኢትዮጵያዊ"
          : "ግሪጎሪያን"
        : system === "ethiopian"
          ? "Ethiopian"
          : "Gregorian";

    const calendarSwitch = (
      <View
        style={[styles.calendarSwitch, { backgroundColor: theme.surfaceColor }]}
        accessibilityRole="tablist"
      >
        {(["gregorian", "ethiopian"] as const).map((system) => {
          const selected = calendarSystem === system;
          return (
            <Pressable
              key={system}
              testID={testID ? `${testID}-calendar-${system}` : undefined}
              accessibilityRole="tab"
              accessibilityLabel={calendarName(system)}
              accessibilityState={{ selected, disabled }}
              disabled={disabled}
              onPress={() => onCalendarSystemChange(system)}
              style={[
                styles.calendarSwitchOption,
                selected && [
                  styles.calendarSwitchOptionSelected,
                  { backgroundColor: theme.backgroundColor },
                ],
              ]}
            >
              <Text
                style={[
                  styles.calendarSwitchText,
                  { color: selected ? theme.primaryColor : theme.mutedTextColor },
                ]}
              >
                {calendarName(system)}
              </Text>
            </Pressable>
          );
        })}
      </View>
    );

    if (!showSelection) {
      return <View style={styles.selectionHeaderCompact}>{calendarSwitch}</View>;
    }

    return (
      <View
        style={[styles.selectionHeader, { borderBottomColor: theme.borderColor }]}
        testID={testID ? `${testID}-selection-header` : undefined}
      >
        <View style={styles.selectionTextBlock} accessibilityLiveRegion="polite">
          <Text
            testID={testID ? `${testID}-selection-primary` : undefined}
            style={[
              styles.selectionPrimary,
              { color: primary ? theme.headerTextColor : theme.mutedTextColor },
            ]}
          >
            {primary || (selectionType === "range" ? dict.selectRange : dict.selectDate)}
          </Text>
          {secondaryText !== "" && (
            <Text
              testID={testID ? `${testID}-selection-secondary` : undefined}
              style={[styles.selectionSecondary, { color: theme.mutedTextColor }]}
            >
              {secondaryText}
            </Text>
          )}
        </View>
        {calendarSwitch}
      </View>
    );
  },
);
