import type { ViewStyle } from "react-native";

/**
 * Represents a specific day in the Ethiopian calendar.
 */
export type EthiopianDate = {
  year: number;
  month: number; // 1 to 13
  day: number; // 1 to 30 (or 1 to 5/6 for Pagumen)
};

/**
 * Represents a selected Gregorian date range.
 */
export type EthiopianDateRange = {
  startDate: Date | null;
  endDate: Date | null;
};

/**
 * Metadata for an Ethiopian calendar month.
 */
export type EthiopianMonth = {
  number: number;
  name: string;
  shortName: string;
  nameAm: string;
  shortNameAm: string;
};

/**
 * Metadata for a weekday.
 */
export type EthiopianWeekday = {
  number: number; // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  name: string;
  shortName: string;
  nameAm: string;
  shortNameAm: string;
};

/**
 * Supported localization codes.
 */
export type EthiopianLocale = "en" | "am";

/** Calendar identifiers accepted by the date picker. EC is the default. */
export type CalendarSystem = "EC" | "GC" | "ethiopian" | "gregorian";

/** Short calendar codes emitted by onCalendarSystemChange. */
export type CalendarSystemCode = "EC" | "GC";

/** Normalized calendar identifiers used by picker internals. */
/**
 * How a picker is presented:
 * - `"inline"` — embedded in your layout.
 * - `"dialog"` — a centered dialog over a dimmed backdrop, with Cancel/Confirm.
 * - `"bottomSheet"` — a panel anchored to the bottom of the screen, with Cancel/Confirm.
 */
export type PickerPresentation = "inline" | "dialog" | "bottomSheet";

/**
 * Accepted values for the `mode` prop. `"modal"` and `"sheet"` are deprecated aliases of
 * `"dialog"` and `"bottomSheet"`.
 */
export type PickerMode = PickerPresentation | "modal" | "sheet";

export type CalendarType = "ethiopian" | "gregorian";

/**
 * Custom color and styling theme for the EthiopianDatePicker component.
 */
export type EthiopianDatePickerTheme = {
  primaryColor?: string;
  textColor?: string;
  mutedTextColor?: string;
  backgroundColor?: string;
  surfaceColor?: string;
  selectedDayTextColor?: string;
  selectedDayBackgroundColor?: string;
  todayTextColor?: string;
  todayBorderColor?: string;
  todayButtonTextColor?: string;
  disabledTextColor?: string;
  disabledBackgroundColor?: string;
  borderColor?: string;
  headerTextColor?: string;
  weekdayTextColor?: string;
  confirmButtonColor?: string;
  cancelButtonColor?: string;
  rangeBackgroundColor?: string;
  rangeTextColor?: string;
  rangeStartEndBackgroundColor?: string;
  rangeStartEndTextColor?: string;
  borderRadius?: number;
};

/**
 * Formatting options for formatEthiopianDate utility.
 */
export type FormatEthiopianDateOptions = {
  locale?: EthiopianLocale;
  format?: "short" | "medium" | "long" | "full";
  pattern?: string;
};

/**
 * Props for the EthiopianDatePicker React Native component.
 */
export type EthiopianDatePickerProps = {
  /**
   * Selection type: "single" for picking one date; "range" for picking start and end dates.
   * Default is "single".
   */
  selectionType?: "single" | "range";

  /**
   * The selected Gregorian date (controlled mode when selectionType="single").
   */
  value?: Date | null;

  /**
   * Initial Gregorian date (uncontrolled mode when selectionType="single").
   */
  defaultValue?: Date | null;

  /**
   * Callback fired when a date is selected and confirmed in single mode.
   * Returns a standard JavaScript Date representing local midnight of the selected day, in either calendar mode.
   */
  onChange?: (date: Date) => void;

  /**
   * The selected Gregorian date range (controlled mode when selectionType="range").
   */
  selectedRange?: EthiopianDateRange | null;

  /**
   * Initial Gregorian date range (uncontrolled mode when selectionType="range").
   */
  defaultSelectedRange?: EthiopianDateRange | null;

  /**
   * Callback fired when a date range is selected (and confirmed in modal mode).
   */
  onRangeChange?: (range: EthiopianDateRange) => void;

  /**
   * Display locale ("en" or "am"). Default is "en".
   */
  locale?: EthiopianLocale;

  /** Calendar displayed by the picker. Accepts EC/GC or ethiopian/gregorian; defaults to GC. */
  calendarSystem?: CalendarSystem;

  /** Called with EC or GC when the user changes the displayed calendar from the header tabs. */
  onCalendarSystemChange?: (calendar: CalendarSystemCode) => void;

  /**
   * How the picker is presented: `"inline"` (default), `"dialog"` or `"bottomSheet"`.
   * `"modal"` and `"sheet"` are deprecated aliases of `"dialog"` and `"bottomSheet"`.
   */
  mode?: PickerMode;

  /**
   * Minimum selectable Gregorian date.
   */
  minimumDate?: Date;

  /**
   * Maximum selectable Gregorian date.
   */
  maximumDate?: Date;

  /**
   * Specific dates to disable or a predicate function receiving Gregorian Date.
   */
  disabledDates?: Date[] | ((date: Date) => boolean);

  /**
   * Initial visibility for the dialog or bottom sheet when uncontrolled. Default is false.
   */
  defaultVisible?: boolean;

  /**
   * Controls visibility of the dialog or bottom sheet.
   */
  visible?: boolean;

  /**
   * Callback triggered when modal opens.
   */
  onOpen?: () => void;

  /**
   * Callback triggered when modal closes or cancel is clicked.
   */
  onClose?: () => void;

  /**
   * Whether to show the "Today" shortcut button. Default is false.
   */
  showTodayButton?: boolean;

  /**
   * Show the same day in the other calendar under each day number (e.g. the Ethiopian day under a
   * Gregorian date). Default is false; screen readers always hear both dates.
   */
  showSecondaryDates?: boolean;

  /**
   * Show the selected date (in both calendars) at the top of the picker. When false, only the
   * Gregorian/Ethiopian switch is shown there. Default is true.
   */
  showSelectionHeader?: boolean;

  /**
   * Custom label for the Today button.
   */
  todayButtonText?: string;

  /**
   * Modal title string.
   */
  title?: string;

  /**
   * Confirm button text for modal mode.
   */
  confirmText?: string;

  /**
   * Cancel button text for modal mode.
   */
  cancelText?: string;

  /**
   * Whether the entire date picker is disabled.
   */
  disabled?: boolean;

  /**
   * Custom outer container style.
   */
  style?: ViewStyle;

  /**
   * Theme overrides.
   */
  theme?: EthiopianDatePickerTheme;

  /**
   * Minimum year boundary for year selector.
   */
  minYear?: number;

  /**
   * Maximum year boundary for year selector.
   */
  maxYear?: number;

  /**
   * Optional test ID for automation testing.
   */
  testID?: string;
};

/**
 * Imperative ref handles exposed by EthiopianDatePicker.
 */
export type EthiopianDatePickerRef = {
  open?: () => void;
  close?: () => void;
  goToToday?: () => void;
  goToDate?: (date: Date) => void;
  setRange?: (range: EthiopianDateRange) => void;
};

/**
 * Represents a time of day.
 */
export type EthiopianTime = {
  hours: number; // 0 to 23
  minutes: number; // 0 to 59
};

/**
 * Traditional Ethiopian time period.
 */
export type EthiopianTimePeriod = "morning" | "afternoon" | "evening" | "night";

/**
 * Formatting options for formatEthiopianTime utility.
 */
export type FormatEthiopianTimeOptions = {
  locale?: EthiopianLocale;
  is24Hour?: boolean;
  useEthiopianConvention?: boolean;
  includePeriod?: boolean;
};

/**
 * Props for the EthiopianTimePicker component.
 */
export type EthiopianTimePickerProps = {
  value?: Date | EthiopianTime | null;
  defaultValue?: Date | EthiopianTime | null;
  onChange?: (time: EthiopianTime, date: Date) => void;
  locale?: EthiopianLocale;
  /**
   * How the picker is presented: `"inline"` (default), `"dialog"` or `"bottomSheet"`.
   * `"modal"` and `"sheet"` are deprecated aliases of `"dialog"` and `"bottomSheet"`.
   */
  mode?: PickerMode;
  /**
   * Visual time selection design: `"slider"` (default) shows one slider at a time for hours or
   * minutes, `"grid"` shows tappable hour/minute chips, `"stepper"` shows up/down steppers.
   * `"clock"` is deprecated (the dial was retired) and renders the slider layout.
   */
  pickerStyle?: "slider" | "grid" | "stepper" | "clock";
  is24Hour?: boolean;
  useEthiopianConvention?: boolean;
  /** Minute step. Defaults to 1 for the slider layout and 5 for grid/stepper. */
  minuteInterval?: 1 | 5 | 10 | 15 | 30;
  defaultVisible?: boolean;
  visible?: boolean;
  onOpen?: () => void;
  onClose?: () => void;
  title?: string;
  confirmText?: string;
  cancelText?: string;
  theme?: EthiopianDatePickerTheme;
  style?: ViewStyle;
  disabled?: boolean;
  testID?: string;
};

/**
 * Imperative ref handles for EthiopianTimePicker.
 */
export type EthiopianTimePickerRef = {
  open?: () => void;
  close?: () => void;
  setTime?: (time: EthiopianTime) => void;
};
