import React, {
  useState,
  useEffect,
  forwardRef,
  useImperativeHandle,
  useCallback,
  useMemo,
} from "react";
import { StyleSheet, View, Text, Pressable } from "react-native";
import { resolveTheme, type ResolvedTheme } from "../EthiopianDatePicker/styles";
import { DatePickerModal } from "../EthiopianDatePicker/DatePickerModal";
import {
  gregorianToEthiopianTime,
  ethiopianToGregorianTime,
  getTimePeriodName,
} from "../../calendar/time";
import { getLocalization } from "../../localization";
import { TimeSlider } from "./TimeSlider";
import { normalizePresentation } from "../../utils/presentation";
import type {
  EthiopianLocale,
  EthiopianTime,
  EthiopianTimePeriod,
  EthiopianTimePickerProps,
  EthiopianTimePickerRef,
} from "../../types";

type PeriodKey = "AM" | "PM" | EthiopianTimePeriod;

const pad2 = (n: number) => String(n).padStart(2, "0");

/** Normalizes minuteInterval to a positive integer divisor of 60 (falls back to 5). */
function normalizeMinuteInterval(interval: number): number {
  const n = Math.round(interval);
  return Number.isFinite(n) && n >= 1 && n <= 60 && 60 % n === 0 ? n : 5;
}

function labels(locale: EthiopianLocale) {
  return locale === "am"
    ? {
        hour: "ሰዓት",
        minute: "ደቂቃ",
        increaseHour: "ሰዓት ጨምር",
        decreaseHour: "ሰዓት ቀንስ",
        increaseMinute: "ደቂቃ ጨምር",
        decreaseMinute: "ደቂቃ ቀንስ",
      }
    : {
        hour: "HOUR",
        minute: "MINUTE",
        increaseHour: "Increase hour",
        decreaseHour: "Decrease hour",
        increaseMinute: "Increase minute",
        decreaseMinute: "Decrease minute",
      };
}

interface ChipGridProps {
  values: number[];
  selected: number | null;
  columns: number;
  kind: "hour" | "minute";
  onSelect: (value: number) => void;
  theme: ResolvedTheme;
  disabled: boolean;
  testID: string;
}

/** A wrapping grid of equally sized, tappable value chips (one row per `columns` values). */
const ChipGrid = React.memo(function ChipGrid({
  values,
  selected,
  columns,
  kind,
  onSelect,
  theme,
  disabled,
  testID,
}: ChipGridProps) {
  const rows: number[][] = [];
  for (let i = 0; i < values.length; i += columns) rows.push(values.slice(i, i + columns));

  return (
    <View accessibilityRole="radiogroup" style={styles.chipGrid}>
      {rows.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.chipRow}>
          {row.map((value) => {
            const isSelected = value === selected;
            return (
              <Pressable
                key={value}
                testID={`${testID}-${kind}-${value}`}
                accessibilityRole="radio"
                accessibilityLabel={`${pad2(value)} ${kind === "hour" ? "hours" : "minutes"}`}
                accessibilityState={{ selected: isSelected, disabled }}
                disabled={disabled}
                onPress={() => onSelect(value)}
                style={({ pressed }) => [
                  styles.chip,
                  {
                    backgroundColor: isSelected ? theme.primaryColor : theme.surfaceColor,
                    opacity: disabled ? 0.5 : pressed && !isSelected ? 0.7 : 1,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.chipText,
                    { color: isSelected ? theme.selectedDayTextColor : theme.textColor },
                    isSelected && styles.chipTextSelected,
                  ]}
                >
                  {kind === "minute" ? pad2(value) : String(value)}
                </Text>
              </Pressable>
            );
          })}
          {/* Pad the last row so chips keep the same width as the rows above. */}
          {Array.from({ length: columns - row.length }, (_, i) => (
            <View key={`pad-${i}`} style={styles.chipPlaceholder} />
          ))}
        </View>
      ))}
    </View>
  );
});

export const EthiopianTimePicker = forwardRef<EthiopianTimePickerRef, EthiopianTimePickerProps>(
  (props, ref) => {
    const {
      value,
      defaultValue,
      onChange,
      locale = "en",
      mode = "inline",
      pickerStyle = "slider",
      is24Hour = false,
      useEthiopianConvention = false,
      minuteInterval: rawMinuteInterval,
      defaultVisible = false,
      visible: controlledVisible,
      onOpen,
      onClose,
      title,
      confirmText,
      cancelText,
      theme: customTheme,
      style,
      disabled = false,
      testID = "eth-time-picker",
    } = props;

    // "clock" is the retired dial design; it now renders the default slider layout.
    const layout: "slider" | "grid" | "stepper" =
      pickerStyle === "grid" || pickerStyle === "stepper" ? pickerStyle : "slider";
    // Sliders allow any minute by default; grid and stepper default to 5-minute steps.
    const minuteInterval = normalizeMinuteInterval(
      rawMinuteInterval ?? (layout === "slider" ? 1 : 5),
    );
    const resolvedTheme = useMemo(() => resolveTheme(customTheme), [customTheme]);
    const dict = getLocalization(locale);
    const text = labels(locale);
    const uses24HourGrid = is24Hour && !useEthiopianConvention;

    const extractTime = (v: Date | EthiopianTime | null | undefined): EthiopianTime => {
      if (v instanceof Date && !isNaN(v.getTime())) {
        return { hours: v.getHours(), minutes: v.getMinutes() };
      }
      if (
        v &&
        !(v instanceof Date) &&
        typeof v.hours === "number" &&
        typeof v.minutes === "number"
      ) {
        return { hours: v.hours, minutes: v.minutes };
      }
      const now = new Date();
      return { hours: now.getHours(), minutes: now.getMinutes() };
    };

    const isControlled = value !== undefined;
    const initialTime = extractTime(value ?? defaultValue);

    const [uncontrolledTime, setUncontrolledTime] = useState<EthiopianTime>(initialTime);
    const activeTime = isControlled ? extractTime(value) : uncontrolledTime;

    const [uncontrolledVisible, setUncontrolledVisible] = useState(defaultVisible);
    const isModalVisible =
      controlledVisible !== undefined ? controlledVisible : uncontrolledVisible;

    const [draftHours, setDraftHours] = useState<number>(activeTime.hours);
    const [draftMinutes, setDraftMinutes] = useState<number>(activeTime.minutes);
    // Grid layout shows one unit at a time; the display segments switch between them.
    const [activeUnit, setActiveUnit] = useState<"hour" | "minute">("hour");

    // Keyed on the time itself, not the object identity, so an inline `value={{...}}` or a new Date
    // on every parent render doesn't wipe out an unconfirmed draft.
    const valueKey =
      value === undefined
        ? "uncontrolled"
        : value === null
          ? "null"
          : `${activeTime.hours}:${activeTime.minutes}`;
    useEffect(() => {
      if (value !== undefined) {
        setDraftHours(activeTime.hours);
        setDraftMinutes(activeTime.minutes);
      }
    }, [valueKey]);

    useEffect(() => {
      if (isModalVisible) {
        setDraftHours(activeTime.hours);
        setDraftMinutes(activeTime.minutes);
        setActiveUnit("hour");
      }
    }, [isModalVisible]);

    const openModal = useCallback(() => {
      if (controlledVisible === undefined) setUncontrolledVisible(true);
      onOpen?.();
    }, [controlledVisible, onOpen]);

    const closeModal = useCallback(() => {
      if (controlledVisible === undefined) setUncontrolledVisible(false);
      onClose?.();
    }, [controlledVisible, onClose]);

    const setTimeImperative = useCallback(
      (newTime: EthiopianTime) => {
        setDraftHours(newTime.hours);
        setDraftMinutes(newTime.minutes);
        if (!isControlled) setUncontrolledTime(newTime);
      },
      [isControlled],
    );

    useImperativeHandle(ref, () => ({
      open: openModal,
      close: closeModal,
      setTime: setTimeImperative,
    }));

    const presentation = normalizePresentation(mode);
    const isOverlayMode = presentation !== "inline";
    const currentHours = isOverlayMode ? draftHours : activeTime.hours;
    const currentMinutes = isOverlayMode ? draftMinutes : activeTime.minutes;

    // Hour as shown to the user: 0–23, 1–12, or the Ethiopian 1–12 solar hour.
    let displayHour: number;
    let ethPeriod: EthiopianTimePeriod | undefined;
    if (useEthiopianConvention) {
      const eth = gregorianToEthiopianTime(currentHours, currentMinutes);
      displayHour = eth.hours;
      ethPeriod = eth.period;
    } else if (is24Hour) {
      displayHour = currentHours;
    } else {
      displayHour = currentHours % 12 === 0 ? 12 : currentHours % 12;
    }

    const updateTime = (newHours: number, newMinutes: number) => {
      const clampedH = ((newHours % 24) + 24) % 24;
      const clampedM = ((newMinutes % 60) + 60) % 60;
      const newTime = { hours: clampedH, minutes: clampedM };
      const dateObj = new Date();
      dateObj.setHours(clampedH, clampedM, 0, 0);

      if (isOverlayMode) {
        setDraftHours(clampedH);
        setDraftMinutes(clampedM);
      } else {
        if (!isControlled) setUncontrolledTime(newTime);
        onChange?.(newTime, dateObj);
      }
    };

    const handleConfirm = () => {
      const finalTime = { hours: draftHours, minutes: draftMinutes };
      const dateObj = new Date();
      dateObj.setHours(draftHours, draftMinutes, 0, 0);

      if (!isControlled) setUncontrolledTime(finalTime);
      onChange?.(finalTime, dateObj);
      closeModal();
    };

    const hourOptions = useMemo(
      () =>
        uses24HourGrid
          ? Array.from({ length: 24 }, (_, i) => i)
          : Array.from({ length: 12 }, (_, i) => i + 1),
      [uses24HourGrid],
    );
    // With 1-minute steps the grid shows every fifth minute; ±1 buttons reach the rest.
    const minuteChipStep = minuteInterval === 1 ? 5 : minuteInterval;
    const minuteOptions = useMemo(
      () => Array.from({ length: 60 / minuteChipStep }, (_, i) => i * minuteChipStep),
      [minuteChipStep],
    );

    const periodOptions: PeriodKey[] = useEthiopianConvention
      ? ["morning", "afternoon", "evening", "night"]
      : ["AM", "PM"];
    const currentPeriodKey: PeriodKey = useEthiopianConvention
      ? (ethPeriod ?? "morning")
      : currentHours >= 12
        ? "PM"
        : "AM";

    const onSelectHour = (newHour: number) => {
      if (uses24HourGrid) {
        updateTime(newHour, currentMinutes);
      } else if (useEthiopianConvention) {
        // Stay in daytime (morning/afternoon) or nighttime (evening/night), and pick the period
        // in which this Ethiopian hour actually occurs: 6–11 → afternoon/night, 12 & 1–5 → morning/evening.
        const isDaytime = ethPeriod === "morning" || ethPeriod === "afternoon";
        const lateHalf = newHour >= 6 && newHour <= 11;
        const period: EthiopianTimePeriod = isDaytime
          ? lateHalf
            ? "afternoon"
            : "morning"
          : lateHalf
            ? "night"
            : "evening";
        updateTime(ethiopianToGregorianTime(newHour, currentMinutes, period).hours, currentMinutes);
      } else {
        const isPm = currentHours >= 12;
        const h24 = newHour === 12 ? (isPm ? 12 : 0) : isPm ? newHour + 12 : newHour;
        updateTime(h24, currentMinutes);
      }
    };

    const onSelectMinute = (newMinute: number) => {
      updateTime(currentHours, newMinute);
    };

    const onSelectPeriod = (targetPeriod: PeriodKey) => {
      if (useEthiopianConvention) {
        const greg = ethiopianToGregorianTime(
          displayHour,
          currentMinutes,
          targetPeriod as EthiopianTimePeriod,
        );
        updateTime(greg.hours, currentMinutes);
      } else {
        const isCurrentlyPm = currentHours >= 12;
        if (targetPeriod === "AM" && isCurrentlyPm) {
          updateTime(currentHours - 12, currentMinutes);
        } else if (targetPeriod === "PM" && !isCurrentlyPm) {
          updateTime(currentHours + 12, currentMinutes);
        }
      }
    };

    const stepHour = (step: number) => {
      // 24h and Ethiopian modes walk through the day; 12h mode cycles within AM or PM.
      if (is24Hour || useEthiopianConvention) {
        updateTime(currentHours + step, currentMinutes);
        return;
      }
      onSelectHour(((displayHour - 1 + step + 12) % 12) + 1);
    };

    const stepMinute = (step: number) => {
      const snapped = Math.round(currentMinutes / minuteInterval) * minuteInterval;
      updateTime(currentHours, snapped + step * minuteInterval);
    };

    const formatPeriodLabel = (p: PeriodKey): string =>
      useEthiopianConvention ? getTimePeriodName(p as EthiopianTimePeriod, locale) : p;

    const theme = resolvedTheme;

    const periodSelector = !uses24HourGrid ? (
      <View
        style={[styles.periodBar, { backgroundColor: theme.surfaceColor }]}
        accessibilityRole="radiogroup"
      >
        {periodOptions.map((period) => {
          const selected = period === currentPeriodKey;
          return (
            <Pressable
              key={period}
              testID={`${testID}-period-${period}`}
              accessibilityRole="radio"
              accessibilityLabel={formatPeriodLabel(period)}
              accessibilityState={{ selected, disabled }}
              disabled={disabled}
              onPress={() => onSelectPeriod(period)}
              style={[
                styles.periodOption,
                selected && styles.periodOptionSelected,
                { backgroundColor: selected ? theme.backgroundColor : "transparent" },
              ]}
            >
              <Text
                numberOfLines={1}
                style={[
                  styles.periodOptionText,
                  { color: selected ? theme.primaryColor : theme.mutedTextColor },
                ]}
              >
                {formatPeriodLabel(period)}
              </Text>
            </Pressable>
          );
        })}
      </View>
    ) : null;

    // In the grid layout each segment is a tab: tapping it shows that unit's grid.
    const displaySegment = (unit: "hour" | "minute", valueText: string) => {
      const isActive = layout !== "stepper" && activeUnit === unit;
      return (
        <Pressable
          testID={`${testID}-${unit === "hour" ? "hours" : "minutes"}-segment`}
          accessibilityRole="tab"
          accessibilityLabel={`${unit === "hour" ? text.hour : text.minute} ${valueText}`}
          accessibilityState={{ selected: isActive, disabled }}
          disabled={disabled}
          onPress={() => setActiveUnit(unit)}
          style={[
            styles.displaySegment,
            {
              backgroundColor: isActive ? theme.rangeBackgroundColor : theme.surfaceColor,
              borderColor: isActive ? theme.primaryColor : "transparent",
            },
          ]}
        >
          <Text
            style={[styles.displayText, { color: isActive ? theme.primaryColor : theme.textColor }]}
          >
            {valueText}
          </Text>
        </Pressable>
      );
    };

    const timeDisplay = (
      <View style={styles.display} accessibilityRole="tablist">
        {displaySegment("hour", pad2(displayHour))}
        <Text style={[styles.displayColon, { color: theme.mutedTextColor }]}>:</Text>
        {displaySegment("minute", pad2(currentMinutes))}
      </View>
    );

    const nudgeButton = (step: 1 | -1) => (
      <Pressable
        testID={`${testID}-minute-${step > 0 ? "plus" : "minus"}`}
        accessibilityRole="button"
        accessibilityLabel={step > 0 ? text.increaseMinute : text.decreaseMinute}
        disabled={disabled}
        onPress={() => updateTime(currentHours, currentMinutes + step)}
        style={[styles.nudgeButton, { backgroundColor: theme.surfaceColor }]}
      >
        <Text style={[styles.nudgeText, { color: theme.primaryColor }]}>
          {step > 0 ? "+1" : "−1"}
        </Text>
      </Pressable>
    );

    const gridLayout =
      activeUnit === "hour" ? (
        <>
          <Text style={[styles.sectionLabel, { color: theme.mutedTextColor }]}>{text.hour}</Text>
          <ChipGrid
            values={hourOptions}
            selected={displayHour}
            columns={6}
            kind="hour"
            onSelect={(hour) => {
              onSelectHour(hour);
              setActiveUnit("minute"); // continue straight to minutes
            }}
            theme={theme}
            disabled={disabled}
            testID={testID}
          />
        </>
      ) : (
        <>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionLabel, { color: theme.mutedTextColor }]}>
              {text.minute}
            </Text>
            {minuteInterval === 1 && (
              <View style={styles.nudgeRow}>
                {nudgeButton(-1)}
                {nudgeButton(1)}
              </View>
            )}
          </View>
          <ChipGrid
            values={minuteOptions}
            selected={currentMinutes}
            columns={6}
            kind="minute"
            onSelect={onSelectMinute}
            theme={theme}
            disabled={disabled}
            testID={testID}
          />
        </>
      );

    // Hour slider positions run in time order: 12, 1, 2 … 11 (or 0 … 23 in 24-hour mode), so
    // dragging right always moves later within the current AM/PM or Ethiopian half-day.
    const hourSliderMax = uses24HourGrid ? 23 : 11;
    const hourSliderValue = uses24HourGrid ? displayHour : displayHour % 12;
    const hourFromSlider = (position: number) =>
      uses24HourGrid ? position : position === 0 ? 12 : position;
    const formatHourPosition = (position: number) =>
      uses24HourGrid ? pad2(position) : String(hourFromSlider(position));

    const sliderStepButton = (unit: "hour" | "minute", step: 1 | -1) => {
      const isHour = unit === "hour";
      const current = isHour ? hourSliderValue : currentMinutes;
      const max = isHour ? hourSliderMax : 60 - minuteInterval;
      const stepSize = isHour ? 1 : minuteInterval;
      const next = current + step * stepSize;
      const atLimit = next < 0 || next > max;
      return (
        <Pressable
          testID={`${testID}-${unit}-${step > 0 ? "plus" : "minus"}`}
          accessibilityRole="button"
          accessibilityLabel={
            isHour
              ? step > 0
                ? text.increaseHour
                : text.decreaseHour
              : step > 0
                ? text.increaseMinute
                : text.decreaseMinute
          }
          accessibilityState={{ disabled: disabled || atLimit }}
          disabled={disabled || atLimit}
          onPress={() => (isHour ? onSelectHour(hourFromSlider(next)) : onSelectMinute(next))}
          style={[
            styles.sliderButton,
            { backgroundColor: theme.surfaceColor, opacity: atLimit ? 0.4 : 1 },
          ]}
        >
          <Text style={[styles.sliderButtonText, { color: theme.primaryColor }]}>
            {step > 0 ? "+" : "−"}
          </Text>
        </Pressable>
      );
    };

    const sliderLayout = (
      <>
        <Text style={[styles.sectionLabel, { color: theme.mutedTextColor }]}>
          {activeUnit === "hour" ? text.hour : text.minute}
        </Text>
        <View style={styles.sliderRow}>
          {sliderStepButton(activeUnit, -1)}
          <View style={styles.sliderTrack}>
            {activeUnit === "hour" ? (
              <TimeSlider
                key="hour"
                testID={`${testID}-hour-slider`}
                value={hourSliderValue}
                min={0}
                max={hourSliderMax}
                onChange={(position) => onSelectHour(hourFromSlider(position))}
                ticks={uses24HourGrid ? [0, 6, 12, 18, 23] : [0, 3, 6, 9, 11]}
                formatValue={formatHourPosition}
                accessibilityLabel={text.hour}
                theme={theme}
                disabled={disabled}
              />
            ) : (
              <TimeSlider
                key="minute"
                testID={`${testID}-minute-slider`}
                value={currentMinutes}
                min={0}
                max={60 - minuteInterval}
                step={minuteInterval}
                onChange={onSelectMinute}
                ticks={[0, 15, 30, 45].filter((t) => t % minuteInterval === 0)}
                formatValue={pad2}
                accessibilityLabel={text.minute}
                theme={theme}
                disabled={disabled}
              />
            )}
          </View>
          {sliderStepButton(activeUnit, 1)}
        </View>
      </>
    );

    const stepperField = (kind: "hour" | "minute", valueText: string) => (
      <View style={[styles.stepperField, { backgroundColor: theme.surfaceColor }]}>
        <Text style={[styles.sectionLabel, styles.stepperLabel, { color: theme.mutedTextColor }]}>
          {kind === "hour" ? text.hour : text.minute}
        </Text>
        <Pressable
          testID={`${testID}-${kind}-up`}
          accessibilityRole="button"
          accessibilityLabel={kind === "hour" ? text.increaseHour : text.increaseMinute}
          accessibilityState={{ disabled }}
          disabled={disabled}
          onPress={() => (kind === "hour" ? stepHour(1) : stepMinute(1))}
          style={[styles.stepperButton, { backgroundColor: theme.backgroundColor }]}
        >
          <Text style={[styles.stepperArrow, { color: theme.primaryColor }]}>⌃</Text>
        </Pressable>
        <Text
          testID={`${testID}-stepper-${kind}-value`}
          style={[styles.stepperValue, { color: theme.textColor }]}
        >
          {valueText}
        </Text>
        <Pressable
          testID={`${testID}-${kind}-down`}
          accessibilityRole="button"
          accessibilityLabel={kind === "hour" ? text.decreaseHour : text.decreaseMinute}
          accessibilityState={{ disabled }}
          disabled={disabled}
          onPress={() => (kind === "hour" ? stepHour(-1) : stepMinute(-1))}
          style={[styles.stepperButton, { backgroundColor: theme.backgroundColor }]}
        >
          <Text style={[styles.stepperArrow, { color: theme.primaryColor }]}>⌄</Text>
        </Pressable>
      </View>
    );

    const stepperLayout = (
      <View style={styles.stepperRow}>
        {stepperField("hour", pad2(displayHour))}
        <Text style={[styles.stepperColon, { color: theme.primaryColor }]}>:</Text>
        {stepperField("minute", pad2(currentMinutes))}
      </View>
    );

    const renderContent = () => (
      <View
        style={[
          styles.container,
          { backgroundColor: theme.backgroundColor, borderRadius: theme.borderRadius },
          style,
        ]}
        testID={testID}
      >
        {layout !== "stepper" && timeDisplay}
        {periodSelector}
        {layout === "slider" ? sliderLayout : layout === "grid" ? gridLayout : stepperLayout}
      </View>
    );

    if (presentation !== "inline") {
      return (
        <DatePickerModal
          visible={isModalVisible}
          presentationMode={presentation}
          onClose={closeModal}
          onConfirm={handleConfirm}
          title={title}
          confirmText={confirmText ?? dict.confirm}
          cancelText={cancelText ?? dict.cancel}
          locale={locale}
          theme={resolvedTheme}
          testID={testID}
        >
          {renderContent()}
        </DatePickerModal>
      );
    }

    return renderContent();
  },
);

EthiopianTimePicker.displayName = "EthiopianTimePicker";

const styles = StyleSheet.create({
  container: {
    padding: 8,
    width: "100%",
    maxWidth: 380,
    alignSelf: "center",
  },
  display: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  displaySegment: {
    minWidth: 84,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 16,
    borderWidth: 2,
    alignItems: "center",
  },
  displayText: {
    fontSize: 44,
    fontWeight: "700",
    fontVariant: ["tabular-nums"],
    letterSpacing: -1,
    includeFontPadding: false,
  },
  displayColon: {
    fontSize: 40,
    fontWeight: "600",
    marginHorizontal: 8,
    includeFontPadding: false,
  },
  periodBar: {
    flexDirection: "row",
    padding: 4,
    borderRadius: 12,
    marginBottom: 14,
  },
  periodOption: {
    flex: 1,
    minHeight: 36,
    paddingHorizontal: 6,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 9,
  },
  periodOptionSelected: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 1,
  },
  periodOptionText: {
    fontSize: 13,
    fontWeight: "700",
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.8,
    marginBottom: 8,
  },
  chipGrid: {
    gap: 8,
    marginBottom: 10,
  },
  chipRow: {
    flexDirection: "row",
    gap: 8,
  },
  chip: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  chipPlaceholder: {
    flex: 1,
  },
  chipText: {
    fontSize: 16,
    fontWeight: "500",
    fontVariant: ["tabular-nums"],
  },
  chipTextSelected: {
    fontWeight: "700",
  },
  sliderRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    marginBottom: 6,
  },
  sliderTrack: {
    flex: 1,
    paddingHorizontal: 14, // room for the thumb at both ends
  },
  sliderButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  sliderButtonText: {
    fontSize: 22,
    fontWeight: "700",
    includeFontPadding: false,
  },
  nudgeRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 8,
  },
  nudgeButton: {
    minWidth: 44,
    height: 30,
    paddingHorizontal: 10,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  nudgeText: {
    fontSize: 13,
    fontWeight: "700",
  },
  stepperRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 12,
  },
  stepperField: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 12,
    borderRadius: 18,
  },
  stepperLabel: {
    marginBottom: 8,
  },
  stepperButton: {
    width: 44,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 18,
  },
  stepperArrow: {
    fontSize: 19,
    lineHeight: 22,
    fontWeight: "700",
    textAlign: "center",
    textAlignVertical: "center",
    includeFontPadding: false,
  },
  stepperValue: {
    fontSize: 34,
    fontWeight: "800",
    fontVariant: ["tabular-nums"],
    marginVertical: 3,
    textAlign: "center",
    includeFontPadding: false,
  },
  stepperColon: {
    fontSize: 28,
    fontWeight: "700",
    marginHorizontal: 8,
  },
});
