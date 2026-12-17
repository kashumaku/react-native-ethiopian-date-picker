# react-native-ethiopian-date-picker

[![npm version](https://img.shields.io/npm/v/react-native-ethiopian-date-picker.svg)](https://www.npmjs.com/package/react-native-ethiopian-date-picker)
[![GitHub Repository](https://img.shields.io/badge/GitHub-Repository-blue?logo=github)](https://github.com/kashumaku/react-native-ethiopian-date-picker)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue.svg)](https://www.typescriptlang.org/)
[![Expo Ready](https://img.shields.io/badge/Expo-Compatible-green.svg)](https://expo.dev/)

A modern, production-ready, fully accessible Ethiopian calendar date picker for **React Native** and **Expo**. Built with TypeScript, zero external dependencies, robust Julian Day Number (JDN) astronomical mathematics, full Amharic and English localization, rich theming, inline, dialog and bottom-sheet presentations, and a headless hook for completely bespoke UI.

---

## Demo

[▶ Watch the demo video](https://raw.githubusercontent.com/kashumaku/react-native-ethiopian-date-picker/master/assets/video/demo_video.mp4)

### Screenshots

<p align="center">
  <img src="https://raw.githubusercontent.com/kashumaku/react-native-ethiopian-date-picker/master/assets/screenshots/Screenshot%20iPhone%2017%2030-10-2026%20at%208.36.27%E2%80%AFPM.png" alt="Demo screen with date, date range, and time fields" width="260" />
  <img src="https://raw.githubusercontent.com/kashumaku/react-native-ethiopian-date-picker/master/assets/screenshots/Screenshot%20iPhone%2017%2030-10-2026%20at%208.37.08%E2%80%AFPM.png" alt="Ethiopian date picker modal" width="260" />
  <img src="https://raw.githubusercontent.com/kashumaku/react-native-ethiopian-date-picker/master/assets/screenshots/Screenshot%20iPhone%2017%2030-10-2026%20at%208.37.34%E2%80%AFPM.png" alt="Ethiopian date picker with a selected date range" width="260" />
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/kashumaku/react-native-ethiopian-date-picker/master/assets/screenshots/Screenshot%20iPhone%2017%2030-10-2026%20at%208.37.55%E2%80%AFPM.png" alt="Dual-ring time picker modal" width="260" />
  <img src="https://raw.githubusercontent.com/kashumaku/react-native-ethiopian-date-picker/master/assets/screenshots/Screenshot%20iPhone%2017%2030-10-2026%20at%208.38.37%E2%80%AFPM.png" alt="Demo screen with selected Ethiopian dates and time" width="260" />
</p>

---

## Features

- 📅 **Accurate Ethiopian Calendar Math** — Full support for all 13 months (Meskerem through Pagumen), precise leap year handling (Pagumen 5/6 days), and Julian Day Number (JDN) conversions.
- 🔁 **Dual-Date Calendar** — The selected date appears at the top in both calendars (optionally under every day too), and a Gregorian/Ethiopian switch changes the main calendar. Values stay standard JavaScript `Date` objects.
- 🔄 **Bidirectional Date Conversion** — Convert effortlessly between standard JavaScript `Date` (Gregorian) and Ethiopian date representations (`{ year, month, day }`).
- ↔️ **Date Range Picker (`selectionType="range"`)** — Seamlessly select start and end date ranges with continuous ribbon highlighting.
- 🕒 **Slider Time Picker** — A large `HH : MM` display whose hour and minute boxes switch between an hour slider and a minute slider, with −/+ buttons for exact steps. Any minute from 00 to 59 can be selected; grid and stepper layouts are also available.
- 🌐 **Built-in English & Amharic (አማርኛ)** — Native Amharic script and English month/weekday names, labels, and formats.
- 🎨 **Deeply Customizable Theming** — Seamless light/dark modes, custom color palettes, surface styling, and custom border radiuses.
- 🪟 **Inline, Dialog & Bottom Sheet** — Embed the picker in your layout, or present it as a centered dialog or a bottom sheet with Cancel/Confirm actions.
- 🪝 **Headless Hook (`useEthiopianDatePicker`)** — Complete UI freedom! Use our reactive state engine to build custom layouts, dropdowns, wheel pickers, or custom grids.
- 🚫 **Flexible Date Constraints** — Enforce `minimumDate`, `maximumDate`, disabled date arrays, or dynamic predicate functions `(date: Date) => boolean`.
- 📝 **Date Formatter Utility** — Flexible `formatEthiopianDate` and `formatEthiopianDateRange` with preset formats and custom pattern tokens.
- ♿ **Accessible & Mobile-First** — Built with native accessibility roles, labels, and hit targets optimized for touch screens.
- 🛡️ **Zero Runtime Dependencies & Tree-Shakeable** — Pure React Native and TypeScript. Ships with ESM, CommonJS, and TypeScript declaration maps.

---

## Installation

```bash
# Using npm
npm install react-native-ethiopian-date-picker

# Using yarn
yarn add react-native-ethiopian-date-picker

# Using pnpm
pnpm add react-native-ethiopian-date-picker

# Using Expo
npx expo install react-native-ethiopian-date-picker
```

### Peer Dependencies
Ensure you have `react` (>= 18.0.0) and `react-native` (>= 0.70.0) installed in your project.

---

## Quick Start

### 1. Inline Calendar (Controlled)

```tsx
import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { EthiopianDatePicker, formatEthiopianDate } from "react-native-ethiopian-date-picker";

export default function App() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        Selected: {formatEthiopianDate(selectedDate)}
      </Text>

      <EthiopianDatePicker
        value={selectedDate}
        onChange={(date) => setSelectedDate(date)}
        showTodayButton
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#F9FAFB",
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 16,
    textAlign: "center",
  },
});
```

---

### 2. Dialog Presentation

```tsx
import React, { useState } from "react";
import { View, Button, Text } from "react-native";
import { EthiopianDatePicker, formatEthiopianDate } from "react-native-ethiopian-date-picker";

export default function DialogExample() {
  const [date, setDate] = useState<Date>(new Date());
  const [visible, setVisible] = useState(false);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ marginBottom: 12 }}>
        Selected: {formatEthiopianDate(date, { locale: "am" })}
      </Text>

      <Button title="Open Ethiopian Date Picker" onPress={() => setVisible(true)} />

      <EthiopianDatePicker
        mode="dialog"
        visible={visible}
        value={date}
        locale="am"
        title="ቀን ይምረጡ"
        confirmText="አረጋግጥ"
        cancelText="ይቅር"
        onChange={(newDate) => {
          setDate(newDate);
          setVisible(false);
        }}
        onClose={() => setVisible(false)}
      />
    </View>
  );
}
```

---

### 3. Date Range Picker Mode

Set `selectionType="range"` to allow selecting a start date and an end date:

```tsx
import React, { useState } from "react";
import { View, Text } from "react-native";
import {
  EthiopianDatePicker,
  formatEthiopianDateRange,
  type EthiopianDateRange,
} from "react-native-ethiopian-date-picker";

export default function RangeExample() {
  const [range, setRange] = useState<EthiopianDateRange>({
    startDate: null,
    endDate: null,
  });

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ textAlign: "center", marginBottom: 12, fontWeight: "600" }}>
        Selected Range: {formatEthiopianDateRange(range, { locale: "am" }) || "None"}
      </Text>

      <EthiopianDatePicker
        selectionType="range"
        selectedRange={range}
        onRangeChange={(newRange) => setRange(newRange)}
        locale="am"
      />
    </View>
  );
}
```

---

### 4. Localized in Amharic (አማርኛ)

Simply pass `locale="am"`:

```tsx
<EthiopianDatePicker
  locale="am"
  value={selectedDate}
  onChange={setSelectedDate}
  showTodayButton
  todayButtonText="ዛሬ"
/>
```

### Gregorian and Ethiopian calendar tabs

The picker starts in Gregorian mode (`"GC"`). Its header shows the selected date in both calendars and a Gregorian/Ethiopian switch (ግሪጎሪያን/ኢትዮጵያዊ in Amharic) (hide the headline with `showSelectionHeader={false}`). Set `showSecondaryDates` to also print the same day in the other calendar under each day number (with the short month name where that calendar's month begins, e.g. "Tah 1"); screen readers always announce both dates. `calendarSystem` accepts `"EC"`/`"GC"` and the descriptive aliases `"ethiopian"`/`"gregorian"`. Gregorian mode uses English calendar labels and default dialog actions (`Cancel` and `Confirm`) regardless of the `locale` setting. The selected value and callbacks remain JavaScript `Date` objects in either mode. In the demo form, the `GC`/`EC` control in each date input switches both date pickers and reformats the displayed date or range in the selected calendar. To control the picker tab, pass `calendarSystem` and update it in `onCalendarSystemChange`:

```tsx
const [calendarSystem, setCalendarSystem] = useState<"EC" | "GC">("GC");

<EthiopianDatePicker
  value={selectedDate}
  onChange={setSelectedDate}
  calendarSystem={calendarSystem}
  onCalendarSystemChange={setCalendarSystem}
/>
```

---

## Advanced Usage

### Min/Max Boundaries and Disabling Dates

```tsx
<EthiopianDatePicker
  value={selectedDate}
  onChange={setSelectedDate}
  // Disable dates before today
  minimumDate={new Date()}
  // Disable dates after 1 year from now
  maximumDate={new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)}
  // Disable Sundays
  disabledDates={(date) => date.getDay() === 0}
/>
```

---

### Custom Theming (Light & Dark Modes)

Pass a custom `theme` object to customize colors and styling:

```tsx
// Dark Theme Example
const darkTheme = {
  backgroundColor: "#1F2937",
  surfaceColor: "#374151",
  textColor: "#F9FAFB",
  mutedTextColor: "#9CA3AF",
  headerTextColor: "#F9FAFB",
  weekdayTextColor: "#9CA3AF",
  primaryColor: "#3B82F6",
  selectedDayBackgroundColor: "#3B82F6",
  selectedDayTextColor: "#FFFFFF",
  todayTextColor: "#60A5FA",
  todayBorderColor: "#3B82F6",
  disabledTextColor: "#4B5563",
  borderColor: "#374151",
  borderRadius: 20,
};

<EthiopianDatePicker
  theme={darkTheme}
  value={selectedDate}
  onChange={setSelectedDate}
/>
```

---

### Imperative Ref API

You can control the picker imperatively using a `ref`:

```tsx
import React, { useRef } from "react";
import { View, Button } from "react-native";
import { EthiopianDatePicker, EthiopianDatePickerRef } from "react-native-ethiopian-date-picker";

export function RefExample() {
  const pickerRef = useRef<EthiopianDatePickerRef>(null);

  return (
    <View>
      <Button title="Jump to Today" onPress={() => pickerRef.current?.goToToday?.()} />
      <Button title="Open Dialog" onPress={() => pickerRef.current?.open?.()} />

      <EthiopianDatePicker
        ref={pickerRef}
        mode="dialog"
        defaultValue={new Date()}
      />
    </View>
  );
}
```

---

### Date Formatting Utility (`formatEthiopianDate`)

Format any standard JavaScript `Date` or `{ year, month, day }` Ethiopian date object:

```tsx
import { formatEthiopianDate } from "react-native-ethiopian-date-picker";

const date = new Date(2026, 8, 25); // September 25, 2026 -> 15 Meskerem 2019

// Built-in presets
formatEthiopianDate(date); // "15 Meskerem 2019" (medium, default)
formatEthiopianDate(date, { format: "short" }); // "15/01/2019"
formatEthiopianDate(date, { format: "long" }); // "Meskerem 15, 2019"
formatEthiopianDate(date, { format: "full" }); // "Friday, Meskerem 15, 2019"

// Amharic localization
formatEthiopianDate(date, { locale: "am" }); // "15 መስከረም 2019"
formatEthiopianDate(date, { locale: "am", format: "full" }); // "ዓርብ, መስከረም 15, 2019"

// Custom pattern formatting
formatEthiopianDate(date, { pattern: "DD/MM/YYYY" }); // "15/01/2019"
formatEthiopianDate(date, { pattern: "dddd, MMMM D, YYYY" }); // "Friday, Meskerem 15, 2019"
formatEthiopianDate(date, { pattern: "YYYY-MM-DD" }); // "2019-01-15"
```

#### Supported Pattern Tokens

| Token | Output | Example |
| :--- | :--- | :--- |
| `YYYY` | 4-digit Ethiopian year | `2019` |
| `YY` | 2-digit Ethiopian year | `19` |
| `MMMM` | Full Ethiopian month name | `Meskerem` / `መስከረም` |
| `MMM` | Short Ethiopian month name | `Mes` / `መስ` |
| `MM` | 2-digit month index (01–13) | `01` |
| `M` | 1-or-2-digit month index (1–13) | `1` |
| `DD` | 2-digit day of month (01–30) | `15` |
| `D` | 1-or-2-digit day of month (1–30) | `15` |
| `dddd` | Full weekday name | `Friday` / `ዓርብ` |
| `ddd` | Short weekday name | `Fri` / `ዓር` |

---

### Headless Hook (`useEthiopianDatePicker`)

If you need a custom UI layout (e.g. horizontal scroll picker, dropdown menu, custom wheel selector), use the headless hook:

```tsx
import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useEthiopianDatePicker, getEthiopianMonthName } from "react-native-ethiopian-date-picker";

export function CustomPicker() {
  const {
    displayedYear,
    displayedMonth,
    selectedDate,
    goToNextMonth,
    goToPreviousMonth,
    selectDay,
    isDayDisabled,
  } = useEthiopianDatePicker({
    defaultValue: new Date(),
    onChange: (d) => console.log("Selected:", d),
  });

  return (
    <View>
      {/* Custom Header */}
      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <TouchableOpacity onPress={goToPreviousMonth}>
          <Text>Prev</Text>
        </TouchableOpacity>
        <Text>
          {getEthiopianMonthName(displayedMonth)} {displayedYear}
        </Text>
        <TouchableOpacity onPress={goToNextMonth}>
          <Text>Next</Text>
        </TouchableOpacity>
      </View>

      {/* Render Custom Day Grid */}
      {/* ... your custom UI */}
    </View>
  );
}
```

---

### Direct Conversion & Calendar Mathematics

Use the underlying arithmetic engine directly in your utilities, state management, or backend sync layers:

```tsx
import {
  toEthiopian,
  toGregorian,
  isEthiopianLeapYear,
  getDaysInEthiopianMonth,
  isValidEthiopianDate,
  getEthiopianMonthGrid,
  getAllEthiopianMonths,
  getAllEthiopianWeekdays,
} from "react-native-ethiopian-date-picker";

// Gregorian Date -> Ethiopian Date
const ethDate = toEthiopian(new Date(2026, 8, 25));
// => { year: 2019, month: 1, day: 15 }

// Ethiopian Date -> JavaScript Date
const gregDate = toGregorian({ year: 2019, month: 1, day: 15 });
// => Date representing local midnight

// Leap Year calculation (Every 4 years, year % 4 === 3 in Ethiopian calendar)
isEthiopianLeapYear(2019); // => true (Pagumen has 6 days)
isEthiopianLeapYear(2018); // => false (Pagumen has 5 days)

// Month Length (Pagumen returns 5 or 6 depending on leap year)
getDaysInEthiopianMonth(2019, 13); // => 6
getDaysInEthiopianMonth(2018, 13); // => 5
getDaysInEthiopianMonth(2019, 1);  // => 30

// Date Validation
isValidEthiopianDate(2019, 13, 6); // => true
isValidEthiopianDate(2018, 13, 6); // => false (not a leap year)

// Calendar Grid Matrix (including leading and trailing empty cells)
const grid = getEthiopianMonthGrid(2019, 1);
```

---

### Ethiopian Time Picker (`<EthiopianTimePicker />`)

The default slider layout shows the selected time in a large `HH : MM` display, a segmented period bar (AM/PM, or morning/afternoon/evening/night with `useEthiopianConvention`), and one slider at a time. Tap the hour or minute box in the display to switch between the hour slider and the minute slider. Drag the slider (or tap anywhere on its track) for large changes, and use the `−`/`+` buttons beside it for single steps. The minute slider moves in one-minute steps by default, so any minute can be chosen; pass `minuteInterval` to snap to 5, 10, 15 or 30 minutes. The hour slider runs in time order (12, 1, 2 … 11, or 00–23 when `is24Hour`), so dragging right always moves later. In Ethiopian mode it runs from 12 ሰዓት ጠዋት (06:00) to 11 ሰዓት ከሰዓት (17:00) during the day, or from 12 ሰዓት ማታ (18:00) to 11 ሰዓት ሌሊት (05:00) at night. Sliders are announced as adjustable controls, so screen-reader users can swipe up or down to change the value.

Set `pickerStyle="grid"` for tappable hour and minute chips (one grid at a time, moving to minutes after an hour is picked), or `pickerStyle="stepper"` for up/down steppers.

The picker supports standard 12-hour, 24-hour, and traditional Ethiopian 12-hour solar day cycle (where sunrise at 6:00 AM Gregorian is 12:00 morning in Ethiopian time):

```tsx
import React, { useState } from "react";
import { View, Text } from "react-native";
import {
  EthiopianTimePicker,
  formatEthiopianTime,
  type EthiopianTime,
} from "react-native-ethiopian-date-picker";

export function TimePickerExample() {
  const [time, setTime] = useState<EthiopianTime>({ hours: 14, minutes: 30 });

  return (
    <View style={{ padding: 20 }}>
      {/* Formatted in Ethiopian solar time convention (e.g. 8:30 ከሰዓት) */}
      <Text style={{ fontSize: 16, fontWeight: "600", marginBottom: 12 }}>
        Selected: {formatEthiopianTime(time, { locale: "am", useEthiopianConvention: true })}
      </Text>

      {/* Bottom sheet with Ethiopian time convention */}
      <EthiopianTimePicker
        mode="bottomSheet"
        visible={true}
        value={time}
        useEthiopianConvention={true}
        locale="am"
        onChange={(newTime) => setTime(newTime)}
      />
    </View>
  );
}
```

---

## API Reference

### `<EthiopianDatePicker />` Props

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `selectionType` | `"single" \| "range"` | `"single"` | Single date picker or date range selection mode. |
| `value` | `Date \| null` | `undefined` | Controlled Gregorian Date value (when `selectionType="single"`). |
| `defaultValue` | `Date \| null` | `new Date()` | Initial Gregorian Date for uncontrolled single mode. |
| `onChange` | `(date: Date) => void` | `undefined` | Callback fired when a single date is selected. |
| `selectedRange` | `EthiopianDateRange \| null` | `undefined` | Controlled Gregorian date range (when `selectionType="range"`). |
| `defaultSelectedRange` | `EthiopianDateRange \| null` | `{ startDate: null, endDate: null }` | Initial Gregorian date range for uncontrolled range mode. |
| `onRangeChange` | `(range: EthiopianDateRange) => void` | `undefined` | Callback fired when a date range is selected/confirmed. |
| `locale` | `"en" \| "am"` | `"en"` | Language locale for month names, weekdays, and buttons. |
| `calendarSystem` | `"EC" \| "GC" \| "ethiopian" \| "gregorian"` | `"GC"` | Active calendar shown in the header and calendar grid. The header tabs can change it. |
| `onCalendarSystemChange` | `(calendar: "EC" \| "GC") => void` | `undefined` | Called with `"EC"` or `"GC"` when the user selects a calendar tab. Use with `calendarSystem` for controlled state. |
| `mode` | `"inline" \| "dialog" \| "bottomSheet"` | `"inline"` | How the picker is presented: embedded in your layout, a centered dialog, or a bottom sheet. `"modal"` and `"sheet"` still work as deprecated aliases. |
| `defaultVisible` | `boolean` | `false` | Initial visibility of the dialog or bottom sheet when uncontrolled. |
| `visible` | `boolean` | `undefined` | Controls visibility when `mode="dialog"` or `mode="bottomSheet"`. |
| `onOpen` | `() => void` | `undefined` | Fired when the dialog or bottom sheet opens. |
| `onClose` | `() => void` | `undefined` | Fired when the dialog or bottom sheet closes or is cancelled. |
| `minimumDate` | `Date` | `undefined` | Minimum selectable Gregorian date. |
| `maximumDate` | `Date` | `undefined` | Maximum selectable Gregorian date. |
| `disabledDates` | `Date[] \| ((date: Date) => boolean)` | `undefined` | Specific dates or dynamic predicate to disable. |
| `showTodayButton`| `boolean` | `false` | Whether to display the "Today" shortcut button. |
| `showSecondaryDates` | `boolean` | `false` | Also show the same day in the other calendar under each day number (cells get slightly taller). |
| `showSelectionHeader` | `boolean` | `true` | Show the selected date (in both calendars) at the top. When `false`, only the Gregorian/Ethiopian switch is shown there. |
| `todayButtonText`| `string` | `"Today"` / `"ዛሬ"` | Custom label for the today button. |
| `title` | `string` | `undefined` | Optional dialog/bottom sheet title. The title row is omitted when not provided. |
| `confirmText` | `string` | `"Confirm"` / `"አረጋግጥ"` | Dialog/bottom sheet confirm button label. |
| `cancelText` | `string` | `"Cancel"` / `"ይቅር"` | Dialog/bottom sheet cancel button label. |
| `theme` | `EthiopianDatePickerTheme` | `defaultTheme` | Color and styling theme overrides. |
| `minYear` | `number` | `1900` | Minimum year allowed in the month/year selector. |
| `maxYear` | `number` | `2100` | Maximum year allowed in the month/year selector. |
| `disabled` | `boolean` | `false` | Disables interaction across the entire picker. |
| `style` | `ViewStyle` | `undefined` | Style overrides for the outer container. |
| `testID` | `string` | `undefined` | Automation test ID prefix. |

---

### `<EthiopianTimePicker />` Props

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `value` | `Date \| EthiopianTime` | `undefined` | Controlled time value. |
| `defaultValue` | `Date \| EthiopianTime` | `Current Time` | Initial uncontrolled time value. |
| `onChange` | `(time: EthiopianTime, date: Date) => void` | `undefined` | Callback fired when time is changed/confirmed. |
| `mode` | `"inline" \| "dialog" \| "bottomSheet"` | `"inline"` | How the picker is presented: inline, a centered dialog, or a bottom sheet. `"modal"` and `"sheet"` still work as deprecated aliases. |
| `pickerStyle` | `"slider" \| "grid" \| "stepper"` | `"slider"` | Choose hour/minute sliders, a chip grid, or up/down steppers. `"clock"` is deprecated and renders the slider layout. |
| `is24Hour` | `boolean` | `false` | Enables 24-hour time format (00:00 to 23:59). |
| `useEthiopianConvention` | `boolean` | `false` | Traditional 12-hour solar day cycle starting at sunrise (~6 AM). |
| `minuteInterval` | `number` | `1` (slider) / `5` (grid, stepper) | Minute step: 1, 5, 10, 15, or 30 minutes. |
| `locale` | `"en" \| "am"` | `"en"` | Language locale for time period labels (ጠዋት, ከሰዓት, ማታ, ሌሊት). |
| `visible` | `boolean` | `undefined` | Controls dialog/bottom sheet visibility. |
| `defaultVisible` | `boolean` | `false` | Initial visibility state when uncontrolled. |
| `onOpen` | `() => void` | `undefined` | Fired when the dialog or bottom sheet opens. |
| `onClose` | `() => void` | `undefined` | Fired when the dialog or bottom sheet closes. |
| `title` | `string` | `undefined` | Optional dialog/bottom sheet title; the heading is omitted when not provided. |
| `confirmText` | `string` | `"Confirm"` / `"አረጋግጥ"` | Dialog/bottom sheet confirm button text. |
| `cancelText` | `string` | `"Cancel"` / `"ይቅር"` | Dialog/bottom sheet cancel button text. |
| `theme` | `EthiopianDatePickerTheme` | `defaultTheme` | Color and styling theme overrides. |
| `disabled` | `boolean` | `false` | Disables user interaction. |
| `testID` | `string` | `"eth-time-picker"` | Automation test ID prefix. |

---

### `EthiopianDatePickerTheme`

| Property | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `primaryColor` | `string` | `"#01848a"` | Primary accent color for active items and buttons. |
| `textColor` | `string` | `"#111827"` | Main text color for numbers and headers. |
| `mutedTextColor` | `string` | `"#6B7280"` | Muted text color for secondary labels. |
| `backgroundColor`| `string` | `"#FFFFFF"` | Background color for the calendar container. |
| `surfaceColor` | `string` | `"#F3F4F6"` | Background for buttons and dropdown elements. |
| `selectedDayBackgroundColor` | `string` | `"#01848a"` | Background for selected day bubble. |
| `selectedDayTextColor` | `string` | `"#FFFFFF"` | Text color for selected day bubble. |
| `rangeBackgroundColor` | `string` | `"#E6F3F4"` | Background for in-between days in a date range. |
| `rangeTextColor` | `string` | `"#01565A"` | Text color for in-between days in a date range. |
| `rangeStartEndBackgroundColor` | `string` | `"#01848a"` | Background for range start/end days. |
| `rangeStartEndTextColor` | `string` | `"#FFFFFF"` | Text color for range start/end days. |
| `todayTextColor` | `string` | `"#01848a"` | Text color for current day indicator in calendar grid. |
| `todayBorderColor` | `string` | `"#01848a"` | Border color for current day indicator in calendar grid. |
| `todayButtonTextColor` | `string` | `"#01848a"` | Text color for the Today shortcut button. |
| `disabledTextColor` | `string` | `"#D1D5DB"` | Text color for disabled date cells. |
| `disabledBackgroundColor` | `string` | `"transparent"`| Background for disabled date cells. |
| `borderColor` | `string` | `"#E5E7EB"` | Color of the divider lines (under the weekday names, above the footer and dialog buttons). The calendar container itself has no border; pass `style={{ borderWidth: 1, borderColor: "…" }}` if you want one. |
| `headerTextColor` | `string` | `"#111827"` | Text color for month & year header. |
| `weekdayTextColor` | `string` | `"#6B7280"` | Text color for column weekday labels. |
| `confirmButtonColor` | `string` | `"#01848a"` | Dialog/bottom sheet confirm button color. |
| `cancelButtonColor` | `string` | `"#6B7280"` | Dialog/bottom sheet cancel button color. |
| `borderRadius` | `number` | `16` | Border radius for container and cells. |

---

## Ethiopian Calendar Overview

The Ethiopian calendar (Ge'ez: የኢትዮጵያ ዘመን አቆጣጠር) is a solar calendar:
- **12 months** of exactly **30 days** each.
- **1 Pagumen** (13th month) of **5 days** (or **6 days** in a leap year).
- **Leap Year**: Occurs every 4 years without exception (when `year % 4 === 3`).
- **New Year (Enkutatash)**: Falls on September 11 (or September 12 in the year preceding a Gregorian leap year).
- **Year Difference**: Approximately 7 to 8 years behind the Gregorian calendar.

### Month Names

| # | English Name | Amharic (አማርኛ) | Days |
| :-: | :--- | :--- | :-: |
| 1 | Meskerem | መስከረም | 30 |
| 2 | Tikimt | ጥቅምት | 30 |
| 3 | Hidar | ኅዳር | 30 |
| 4 | Tahsas | ታኅሣሥ | 30 |
| 5 | Tir | ጥር | 30 |
| 6 | Yekatit | የካቲት | 30 |
| 7 | Megabit | መጋቢት | 30 |
| 8 | Miazia | ሚያዝያ | 30 |
| 9 | Ginbot | ግንቦት | 30 |
| 10 | Sene | ሰኔ | 30 |
| 11 | Hamle | ሐምሌ | 30 |
| 12 | Nehase | ነሐሴ | 30 |
| 13 | Pagumen | ጳጉሜን | 5 or 6 |

---

## Contributing

Contributions, bug reports, and feature suggestions are very welcome!

- **GitHub Repository**: [https://github.com/kashumaku/react-native-ethiopian-date-picker](https://github.com/kashumaku/react-native-ethiopian-date-picker)
- **Issues & Discussions**: [https://github.com/kashumaku/react-native-ethiopian-date-picker/issues](https://github.com/kashumaku/react-native-ethiopian-date-picker/issues)

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/my-feature`)
3. Commit your changes (`git commit -m 'Add some feature'`)
4. Push to the branch (`git push origin feature/my-feature`)
5. Open a Pull Request

---

## License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.
