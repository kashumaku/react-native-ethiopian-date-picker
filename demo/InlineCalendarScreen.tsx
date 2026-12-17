import React, { useState } from "react";
import { StyleSheet, Text, View, Pressable, ScrollView } from "react-native";
import {
  EthiopianDatePicker,
  formatEthiopianDate,
  type EthiopianDatePickerTheme,
  type EthiopianDateRange,
  type EthiopianLocale,
} from "../src";

type SelectionType = "single" | "range";

export interface InlineCalendarScreenProps {
  locale: EthiopianLocale;
  calendarSystem: "EC" | "GC";
  onCalendarSystemChange: (calendar: "EC" | "GC") => void;
  theme?: EthiopianDatePickerTheme;
  isDark: boolean;
}

const formatGregorian = (date: Date) =>
  new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);

/** Demo screen showing the date picker embedded inline, with the selection in both calendars. */
export function InlineCalendarScreen({
  locale,
  calendarSystem,
  onCalendarSystemChange,
  theme,
  isDark,
}: InlineCalendarScreenProps) {
  const [selectionType, setSelectionType] = useState<SelectionType>("single");
  const [date, setDate] = useState<Date | null>(new Date());
  const [range, setRange] = useState<EthiopianDateRange>({ startDate: null, endDate: null });

  const isAm = locale === "am";
  const textColor = isDark ? "#FAFAFA" : "#09090B";
  const mutedColor = isDark ? "#A1A1AA" : "#71717A";
  const surfaceColor = isDark ? "#18181B" : "#F4F4F5";
  const formatEthiopian = (d: Date) => formatEthiopianDate(d, { locale, format: "full" });

  const rows: Array<{ label: string; gregorian: string; ethiopian: string }> =
    selectionType === "single"
      ? date
        ? [
            {
              label: isAm ? "የተመረጠ ቀን" : "Selected",
              gregorian: formatGregorian(date),
              ethiopian: formatEthiopian(date),
            },
          ]
        : []
      : [
          ...(range.startDate
            ? [
                {
                  label: isAm ? "ከ" : "From",
                  gregorian: formatGregorian(range.startDate),
                  ethiopian: formatEthiopian(range.startDate),
                },
              ]
            : []),
          ...(range.endDate
            ? [
                {
                  label: isAm ? "እስከ" : "To",
                  gregorian: formatGregorian(range.endDate),
                  ethiopian: formatEthiopian(range.endDate),
                },
              ]
            : []),
        ];

  const rangeDays =
    selectionType === "range" && range.startDate && range.endDate
      ? Math.round((range.endDate.getTime() - range.startDate.getTime()) / 86_400_000) + 1
      : null;

  return (
    <ScrollView contentContainerStyle={styles.scroll}>
      {/* Single / Range switch */}
      <View
        style={[styles.segmented, { backgroundColor: surfaceColor }]}
        accessibilityRole="tablist"
      >
        {(["single", "range"] as const).map((type) => {
          const selected = selectionType === type;
          return (
            <Pressable
              key={type}
              accessibilityRole="tab"
              accessibilityState={{ selected }}
              onPress={() => setSelectionType(type)}
              style={[
                styles.segment,
                selected && { backgroundColor: isDark ? "#27272A" : "#FFFFFF" },
              ]}
            >
              <Text style={[styles.segmentText, { color: selected ? "#01848a" : mutedColor }]}>
                {type === "single"
                  ? isAm
                    ? "አንድ ቀን"
                    : "Single date"
                  : isAm
                    ? "የቀን ክልል"
                    : "Date range"}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <EthiopianDatePicker
        // Remount when switching type so each mode starts on its own selection.
        key={selectionType}
        mode="inline"
        selectionType={selectionType}
        value={date}
        onChange={setDate}
        selectedRange={range}
        onRangeChange={setRange}
        locale={locale}
        calendarSystem={calendarSystem}
        onCalendarSystemChange={onCalendarSystemChange}
        theme={theme}
        showTodayButton
      />

      {/* Selection in both calendars */}
      <View style={[styles.resultCard, { backgroundColor: surfaceColor }]}>
        {rows.length === 0 ? (
          <Text style={[styles.placeholder, { color: mutedColor }]}>
            {selectionType === "single"
              ? isAm
                ? "ቀን ይምረጡ"
                : "Tap a day to select it"
              : isAm
                ? "የመጀመሪያ እና የመጨረሻ ቀን ይምረጡ"
                : "Tap a start day, then an end day"}
          </Text>
        ) : (
          rows.map((row) => (
            <View key={row.label} style={styles.resultRow}>
              <Text style={[styles.resultLabel, { color: mutedColor }]}>{row.label}</Text>
              <Text style={[styles.resultPrimary, { color: textColor }]}>{row.ethiopian}</Text>
              <Text style={[styles.resultSecondary, { color: mutedColor }]}>{row.gregorian}</Text>
            </View>
          ))
        )}
        {rangeDays !== null && (
          <Text style={[styles.rangeDays, { color: "#01848a" }]}>
            {isAm ? `${rangeDays} ቀናት` : `${rangeDays} ${rangeDays === 1 ? "day" : "days"}`}
          </Text>
        )}
        {rows.length > 0 && (
          <Pressable
            accessibilityRole="button"
            onPress={() =>
              selectionType === "single"
                ? setDate(null)
                : setRange({ startDate: null, endDate: null })
            }
            style={styles.clearButton}
          >
            <Text style={[styles.clearText, { color: "#01848a" }]}>{isAm ? "አጽዳ" : "Clear"}</Text>
          </Pressable>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { padding: 24, maxWidth: 460, width: "100%", alignSelf: "center", gap: 16 },
  segmented: { flexDirection: "row", padding: 4, borderRadius: 12 },
  segment: {
    flex: 1,
    minHeight: 36,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 9,
  },
  segmentText: { fontSize: 13, fontWeight: "700" },
  resultCard: { borderRadius: 16, padding: 16, gap: 12 },
  placeholder: { fontSize: 14, textAlign: "center", paddingVertical: 8 },
  resultRow: { gap: 2 },
  resultLabel: { fontSize: 11, fontWeight: "700", letterSpacing: 0.6, textTransform: "uppercase" },
  resultPrimary: { fontSize: 16, fontWeight: "700" },
  resultSecondary: { fontSize: 14 },
  rangeDays: { fontSize: 13, fontWeight: "700" },
  clearButton: { alignSelf: "flex-start", paddingVertical: 4 },
  clearText: { fontSize: 14, fontWeight: "700" },
});
