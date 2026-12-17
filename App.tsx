import React, { useEffect, useState } from "react";
import { StatusBar } from "expo-status-bar";
import { BackHandler, StyleSheet, Text, View, Pressable, ScrollView } from "react-native";
import {
  EthiopianDatePicker,
  EthiopianTimePicker,
  formatEthiopianDate,
  formatEthiopianTime,
  toEthiopian,
  type EthiopianDateRange,
  type EthiopianLocale,
  type EthiopianTime,
  type PickerPresentation,
} from "./src";
import { InlineCalendarScreen } from "./demo/InlineCalendarScreen";

type PickerType = "grad" | "exp" | "startTime" | null;
type Screen = "demo" | "inlineCalendar";

const darkTheme = {
  backgroundColor: "#18181B",
  surfaceColor: "#27272A",
  textColor: "#FAFAFA",
  mutedTextColor: "#A1A1AA",
  headerTextColor: "#FAFAFA",
  weekdayTextColor: "#A1A1AA",
  primaryColor: "#01848a",
  selectedDayBackgroundColor: "#01848a",
  selectedDayTextColor: "#FFFFFF",
  rangeBackgroundColor: "#013B3E",
  rangeTextColor: "#73DFE3",
  rangeStartEndBackgroundColor: "#01848a",
  rangeStartEndTextColor: "#FFFFFF",
  todayTextColor: "#01848a",
  todayBorderColor: "#01848a",
  todayButtonTextColor: "#01848a",
  disabledTextColor: "#52525B",
  disabledBackgroundColor: "transparent",
  borderColor: "#27272A",
  borderRadius: 16,
};

export default function App() {
  const [mode, setMode] = useState<PickerPresentation>("dialog");
  const [locale, setLocale] = useState<EthiopianLocale>("am");
  const [calendarSystem, setCalendarSystem] = useState<"EC" | "GC">("GC");
  const [isDark, setIsDark] = useState(false);
  const [activePicker, setActivePicker] = useState<PickerType>(null);
  const [screen, setScreen] = useState<Screen>("demo");

  // Android hardware back returns from the inline calendar screen to the demo.
  useEffect(() => {
    if (screen === "demo") return;
    const subscription = BackHandler.addEventListener("hardwareBackPress", () => {
      setScreen("demo");
      return true;
    });
    return () => subscription.remove();
  }, [screen]);

  // Form Fields
  const [gradDate, setGradDate] = useState<Date | null>(null);
  const [isBottomSheetOpen, setIsBottomSheetOpen] = useState(false);
  const [bottomSheetDate, setBottomSheetDate] = useState<Date | null>(null);
  const [expRange, setExpRange] = useState<EthiopianDateRange>({
    startDate: null,
    endDate: null,
  });
  const [startTime, setStartTime] = useState<EthiopianTime | null>(null);

  const isAm = locale === "am";
  const formatSelectedDate = (date: Date) => calendarSystem === "GC"
    ? new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(date)
    : formatEthiopianDate(toEthiopian(date), { locale, format: "long" });
  const gradText = gradDate ? formatSelectedDate(gradDate) : "";
  const expText = expRange.startDate && expRange.endDate
    ? `${formatSelectedDate(expRange.startDate)} – ${formatSelectedDate(expRange.endDate)}`
    : expRange.startDate
    ? formatSelectedDate(expRange.startDate)
    : expRange.endDate
    ? formatSelectedDate(expRange.endDate)
    : "";
  const startTimeText = startTime ? formatEthiopianTime(startTime, { locale }) : "";

  const themeConfig = isDark ? darkTheme : undefined;
  const bgColor = isDark ? "#09090B" : "#FFFFFF";
  const textColor = isDark ? "#FAFAFA" : "#09090B";
  const mutedColor = isDark ? "#A1A1AA" : "#71717A";
  const borderLineColor = isDark ? "#27272A" : "#E4E4E7";
  const renderLaunchButton = ({
    icon,
    title,
    subtitle,
    accessibilityLabel,
    onPress,
  }: {
    icon: string;
    title: string;
    subtitle: string;
    accessibilityLabel: string;
    onPress: () => void;
  }) => (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      style={({ pressed }) => [
        styles.launchButton,
        { borderColor: "#01848a", opacity: pressed ? 0.7 : 1 },
      ]}
    >
      <Text style={styles.leadingFieldIcon}>{icon}</Text>
      <View style={styles.launchButtonBody}>
        <Text style={styles.launchButtonTitle}>{title}</Text>
        <Text style={[styles.launchButtonSubtitle, { color: mutedColor }]} numberOfLines={1}>
          {subtitle}
        </Text>
      </View>
      <Text style={styles.launchButtonChevron}>›</Text>
    </Pressable>
  );

  const renderCalendarToggle = () => (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={calendarSystem === "GC" ? "Gregorian calendar" : "Ethiopian calendar"}
      accessibilityHint="Switch calendar system"
      onPress={() => setCalendarSystem(calendarSystem === "GC" ? "EC" : "GC")}
      style={styles.calendarToggleButton}
    >
      <Text style={[styles.actionBtnText, { color: "#01848a" }]}>{calendarSystem}</Text>
    </Pressable>
  );

  return (
    <View style={[styles.container, { paddingTop: 35, backgroundColor: bgColor }]}>
      <StatusBar style={isDark ? "light" : "dark"} />

      {/* Screen Navigation Header */}
      <View style={[styles.navHeader, { backgroundColor: bgColor, borderBottomColor: isDark ? "#18181B" : "#F4F4F5" }]}>
        <Pressable
          style={styles.navIconBtn}
          accessibilityRole="button"
          accessibilityLabel="Back"
          onPress={() => setScreen("demo")}
        >
          <Text style={[styles.navIcon, { color: textColor }]}>‹</Text>
        </Pressable>
        <Text style={[styles.navTitle, { color: textColor }]}>
          {screen === "inlineCalendar" ? (isAm ? "የቀን መቁጠሪያ" : "Inline Calendar") : "Demo"}
        </Text>
        
        {/* Header Right Actions: Locale and Theme Switchers */}
        <View style={styles.navActions}>
          <Pressable
            style={[styles.actionBtn, { backgroundColor: isDark ? "#27272A" : "#F4F4F5" }]}
            onPress={() => setLocale(locale === "am" ? "en" : "am")}
          >
            <Text style={[styles.actionBtnText, { color: textColor }]}>
              {locale === "am" ? "EN" : "አማ"}
            </Text>
          </Pressable>

          <Pressable
            style={[styles.actionBtn, { backgroundColor: isDark ? "#27272A" : "#F4F4F5" }]}
            onPress={() => setIsDark(!isDark)}
          >
            <Text style={[styles.actionBtnText, { color: textColor }]}>
              {isDark ? "☀️" : "🌙"}
            </Text>
          </Pressable>
        </View>
      </View>

      {screen === "inlineCalendar" ? (
        <InlineCalendarScreen
          locale={locale}
          calendarSystem={calendarSystem}
          onCalendarSystemChange={setCalendarSystem}
          theme={themeConfig}
          isDark={isDark}
        />
      ) : (
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        {/* Date picker */}
        <View style={styles.fieldGroup}>
          <Text style={[styles.label, { color: mutedColor }]}>Pick Date</Text>
          <View style={[styles.underlineInput, { borderBottomColor: borderLineColor }, activePicker === "grad" && styles.underlineInputActive]}>
            <Text style={styles.leadingFieldIcon}>🎓</Text>
            <Pressable style={styles.inputValue} onPress={() => setActivePicker("grad")}>
              <Text style={[styles.inputText, { color: textColor }, !gradDate && styles.placeholderText]}>
                  {gradText || "DD/MM/YYYY"}
              </Text>
            </Pressable>
            {renderCalendarToggle()}
          </View>
        </View>

        {/* Date range picker */}
        <View style={styles.fieldGroup}>
          <Text style={[styles.label, { color: mutedColor }]}>Pick Date Range</Text>
          <View style={[styles.underlineInput, { borderBottomColor: borderLineColor }, activePicker === "exp" && styles.underlineInputActive]}>
            <Text style={styles.leadingFieldIcon}>💼</Text>
            <Pressable style={styles.inputValue} onPress={() => setActivePicker("exp")}>
              <Text style={[styles.inputText, { color: textColor }, !expRange.startDate && styles.placeholderText]}>
                  {expText || "DD/MM/YYYY - DD/MM/YYYY"}
              </Text>
            </Pressable>
            {renderCalendarToggle()}
          </View>
        </View>

        {/* Time picker */}
        <View style={styles.fieldGroup}>
          <Text style={[styles.label, { color: mutedColor }]}>Pick Time</Text>
          <Pressable
            style={[
              styles.underlineInput,
              { borderBottomColor: borderLineColor },
              activePicker === "startTime" && styles.underlineInputActive,
            ]}
            onPress={() => setActivePicker("startTime")}
          >
            <Text style={styles.leadingFieldIcon}>⏰</Text>
            <Text style={[styles.inputText, { color: textColor }, !startTime && styles.placeholderText]}>
              {startTimeText || "HH:MM AM"}
            </Text>
          </Pressable>
        </View>

        {/* Other ways to present the picker */}
        <Text style={[styles.label, { color: mutedColor }]}>
          {isAm ? "ሌሎች የአቀራረብ ዓይነቶች" : "MORE PRESENTATIONS"}
        </Text>
        <View style={styles.launchButtons}>
          {renderLaunchButton({
            icon: "📅",
            title: isAm ? "የቀን መቁጠሪያ" : "Inline Calendar",
            subtitle: isAm ? "በገጹ ውስጥ የተካተተ" : "Embedded in its own screen",
            accessibilityLabel: isAm ? "የቀን መቁጠሪያ ክፈት" : "Open inline calendar",
            onPress: () => {
              setActivePicker(null);
              setScreen("inlineCalendar");
            },
          })}
          {renderLaunchButton({
            icon: "🗓️",
            title: isAm ? "ከታች የሚወጣ መምረጫ" : "Bottom Sheet",
            subtitle: bottomSheetDate
              ? formatSelectedDate(bottomSheetDate)
              : isAm
                ? "ከማያ ገጹ ግርጌ ይከፈታል"
                : "Slides up from the bottom of the screen",
            accessibilityLabel: isAm ? "ከታች የሚወጣ መምረጫ ክፈት" : "Open bottom sheet date picker",
            onPress: () => {
              setActivePicker(null);
              setIsBottomSheetOpen(true);
            },
          })}
        </View>

        {/* Bottom sheet date picker */}
        {isBottomSheetOpen && (
          <EthiopianDatePicker
            mode="bottomSheet"
            visible
            title={isAm ? "ቀን ይምረጡ" : "Select a date"}
            value={bottomSheetDate}
            locale={locale}
            calendarSystem={calendarSystem}
            onCalendarSystemChange={setCalendarSystem}
            theme={themeConfig}
            showTodayButton
            onChange={(d) => {
              setBottomSheetDate(d);
              setIsBottomSheetOpen(false);
            }}
            onClose={() => setIsBottomSheetOpen(false)}
          />
        )}

        {/* Inline Picker View (when inline mode active) */}
        {mode === "inline" && activePicker && (
          <View style={styles.inlineBox}>
            <Text style={[styles.inlineTitle, { color: textColor }]}>
              {activePicker === "grad" ? "Pick Date" : activePicker === "exp" ? "Pick Date Range" : "Pick Time"}
            </Text>
            {activePicker === "startTime" ? (
              <EthiopianTimePicker
                mode="inline"
                value={startTime ?? undefined}
                locale={locale}
                theme={themeConfig}
                onChange={(t) => setStartTime(t)}
              />
            ) : (
              <EthiopianDatePicker
                mode="inline"
                selectionType={activePicker === "exp" ? "range" : "single"}
                value={gradDate}
                selectedRange={expRange}
                locale={locale}
                calendarSystem={calendarSystem}
                onCalendarSystemChange={setCalendarSystem}
                theme={themeConfig}
                showTodayButton
                onChange={(d) => setGradDate(d)}
                onRangeChange={(r) => setExpRange(r)}
              />
            )}
          </View>
        )}

        {/* Modal / Sheet Overlay Date Picker */}
        {mode !== "inline" && (activePicker === "grad" || activePicker === "exp") && (
          <EthiopianDatePicker
            mode={mode}
            visible={true}
            selectionType={activePicker === "exp" ? "range" : "single"}
            value={gradDate}
            selectedRange={expRange}
            locale={locale}
            calendarSystem={calendarSystem}
            onCalendarSystemChange={setCalendarSystem}
            theme={themeConfig}
            showTodayButton
            confirmText={isAm ? "አረጋግጥ" : "Confirm"}
            cancelText={isAm ? "ይቅር" : "Cancel"}
            onChange={(d) => {
              setGradDate(d);
              setActivePicker(null);
            }}
            onRangeChange={(r) => {
              setExpRange(r);
              if (r.startDate && r.endDate) setActivePicker(null);
            }}
            onClose={() => setActivePicker(null)}
          />
        )}

        {/* Modal / Sheet Overlay Time Picker */}
        {mode !== "inline" && activePicker === "startTime" && (
          <EthiopianTimePicker
            mode={mode}
            visible={true}
            value={startTime ?? undefined}
            locale={locale}
            theme={themeConfig}
           
            confirmText={isAm ? "አረጋግጥ" : "Confirm"}
            cancelText={isAm ? "ይቅር" : "Cancel"}
            onChange={(t) => {
              setStartTime(t);
              setActivePicker(null);
            }}
            onClose={() => setActivePicker(null)}
          />
        )}
      </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },
  navHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F4F4F5",
    backgroundColor: "#FFFFFF",
  },
  navIconBtn: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
  },
  navIcon: {
    fontSize: 32,
    fontWeight: "300",
    color: "#09090B",
    marginTop: -4,
  },
  navTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#09090B",
    letterSpacing: -0.3,
  },
  navActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  calendarToggleButton: {
    minWidth: 34,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 4,
    paddingHorizontal: 5,
  },
  actionBtn: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  actionBtnText: {
    fontSize: 13,
    fontWeight: "700",
  },
  scroll: { padding: 24, maxWidth: 460, width: "100%", alignSelf: "center" },
  title: { fontSize: 26, fontWeight: "800", color: "#09090B", letterSpacing: -0.5 },
  subtitle: { fontSize: 14, color: "#71717A", marginTop: 4, marginBottom: 28 },
  fieldGroup: { marginBottom: 24 },
  label: { fontSize: 12, fontWeight: "700", color: "#71717A", letterSpacing: 0.6, marginBottom: 8 },
  row: {
    flexDirection: "row",
    gap: 16,
  },
  col: {
    flex: 1,
  },
  underlineInput: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1.5,
    borderBottomColor: "#E4E4E7",
    paddingVertical: 12,
    fontSize: 17,
    fontWeight: "600",
    color: "#09090B",
  },
  inputValue: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 8,
  },
  underlineInputActive: {
    borderBottomColor: "#01848a",
  },
  inputText: { fontSize: 16, fontWeight: "600", color: "#09090B", flex: 1 },
  placeholderText: { color: "#A1A1AA", fontWeight: "400" },
  fieldIcon: { fontSize: 18, marginLeft: 8 },
  leadingFieldIcon: { fontSize: 18, marginRight: 8 },
  launchButtons: { gap: 12 },
  launchButton: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1.5,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  launchButtonBody: { flex: 1, gap: 2 },
  launchButtonTitle: { fontSize: 16, fontWeight: "700", color: "#01848a" },
  launchButtonSubtitle: { fontSize: 13 },
  launchButtonChevron: { fontSize: 22, fontWeight: "600", color: "#01848a", marginTop: -2 },
  inlineBox: { marginTop: 12, alignItems: "center" },
  inlineTitle: { fontSize: 14, fontWeight: "700", color: "#09090B", marginBottom: 12 },
});
