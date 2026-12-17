# react-native-ethiopian-date-picker

[![npm version](https://img.shields.io/npm/v/react-native-ethiopian-date-picker.svg)](https://www.npmjs.com/package/react-native-ethiopian-date-picker)
[![GitHub Repository](https://img.shields.io/badge/GitHub-Repository-blue?logo=github)](https://github.com/kashumaku/react-native-ethiopian-date-picker)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue.svg)](https://www.typescriptlang.org/)
[![Expo Ready](https://img.shields.io/badge/Expo-Compatible-green.svg)](https://expo.dev/)

Ethiopian and Gregorian date and time pickers for **React Native** and **Expo**. Written in TypeScript with no runtime dependencies: accurate Ethiopian calendar conversion, English and Amharic (አማርኛ) labels, theming, inline, dialog and bottom-sheet presentations, and a headless hook for custom UIs.

<p align="center">
  <img src="https://raw.githubusercontent.com/kashumaku/react-native-ethiopian-date-picker/master/assets/screenshots/inline-calendar.png" alt="Inline calendar: selected date in Gregorian and Ethiopian, Gregorian/Ethiopian switch, month navigation and day grid" width="260" />
  <img src="https://raw.githubusercontent.com/kashumaku/react-native-ethiopian-date-picker/master/assets/screenshots/date-range-dialog.png" alt="Date range in a dialog: range summary in both calendars, highlighted range and Today, Cancel and Confirm buttons" width="260" />
  <img src="https://raw.githubusercontent.com/kashumaku/react-native-ethiopian-date-picker/master/assets/screenshots/time-picker-dialog.png" alt="Time picker dialog: large time display, AM/PM switch and minute slider with minus and plus buttons" width="260" />
</p>

## Contents

- [Features](#features)
- [Installation](#installation)
- [Quick start](#quick-start)
- [Guides](#guides) — calendars, dialogs and bottom sheets, ranges, Amharic, limits, theming, refs, time picker, formatting, conversion, headless hook
- [API reference](#api-reference)
- [Upgrading from 1.x](#upgrading-from-1x)
- [Ethiopian calendar overview](#ethiopian-calendar-overview)
- [Contributing](#contributing) · [License](#license)

---

## Features

- 📅 **Accurate Ethiopian calendar** — all 13 months, Pagumen leap years (5 or 6 days) and Julian Day Number conversion, checked day by day against the ICU Ethiopic calendar from 100 to 3000 CE.
- 🔁 **Gregorian and Ethiopian in one picker** — the selected date is shown in both calendars, and a Gregorian/Ethiopian switch changes the calendar grid. Values are always plain JavaScript `Date` objects.
- ↔️ **Single dates and ranges** — `selectionType="range"` selects a start and end date with a continuous highlight.
- 🕒 **Time picker** — hour and minute sliders with −/+ buttons (any minute 00–59), 12-hour, 24-hour and the traditional Ethiopian day cycle (ጠዋት, ከሰዓት, ማታ, ሌሊት). Grid and stepper layouts are also available.
- 🪟 **Inline, dialog or bottom sheet** — embed the picker, or present it as a centered dialog or a bottom sheet with Cancel/Confirm.
- 🌐 **English and Amharic** — month, weekday and button labels in both languages.
- 🎨 **Theming** — one `primaryColor` restyles everything; every color can be overridden for light and dark modes.
- 🚫 **Date limits** — `minimumDate`, `maximumDate`, a list of disabled dates, or a `(date) => boolean` predicate.
- 📝 **Formatting** — `formatEthiopianDate`, `formatEthiopianDateRange` and `formatEthiopianTime` with presets and pattern tokens.
- 🪝 **Headless hook** — `useEthiopianDatePicker` gives you the picker's state and actions for a fully custom UI.
- ♿ **Accessible** — screen-reader labels announce dates in both calendars; sliders are adjustable controls; touch targets are at least 40 pt.
- 🛡️ **No runtime dependencies** — pure React Native and TypeScript; ships ESM, CommonJS and type declarations, and is tree-shakeable.

---

## Installation

```bash
npm install react-native-ethiopian-date-picker
# or
yarn add react-native-ethiopian-date-picker
# or
pnpm add react-native-ethiopian-date-picker
# or, in an Expo project
npx expo install react-native-ethiopian-date-picker
```

Peer dependencies: `react` ≥ 18 and `react-native` ≥ 0.70. No native code — works in Expo Go.

---

## Quick start

```tsx
import React, { useState } from "react";
import { Text, View } from "react-native";
import { EthiopianDatePicker, formatEthiopianDate } from "react-native-ethiopian-date-picker";

export default function App() {
  const [date, setDate] = useState<Date | null>(new Date());

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      <Text style={{ textAlign: "center", marginBottom: 16 }}>
        {date ? formatEthiopianDate(date) : "No date"}
      </Text>
      <EthiopianDatePicker value={date} onChange={setDate} showTodayButton />
    </View>
  );
}
```

The picker opens in the Gregorian calendar. Users can switch to the Ethiopian calendar from the header; `onChange` always receives a JavaScript `Date`.

---

## Guides

### Gregorian and Ethiopian calendars

The header shows the selected date in both calendars, plus a **Gregorian | Ethiopian** switch (ግሪጎሪያን | ኢትዮጵያዊ in Amharic) that changes the calendar grid. Switching keeps the selected day in view.

- Start in the Ethiopian calendar with `calendarSystem="EC"`. It accepts `"EC"`/`"GC"` or `"ethiopian"`/`"gregorian"`.
- To control the switch yourself, pair `calendarSystem` with `onCalendarSystemChange`:

  ```tsx
  const [calendar, setCalendar] = useState<"EC" | "GC">("EC");

  <EthiopianDatePicker
    value={date}
    onChange={setDate}
    calendarSystem={calendar}
    onCalendarSystemChange={setCalendar}
  />;
  ```

- `showSecondaryDates` also prints the other calendar's day under every day number (e.g. "Tah 1" where Tahsas begins). Screen readers always announce both dates.
- `showSelectionHeader={false}` hides the selected-date headline and keeps only the switch.
- The Gregorian calendar always uses English labels and the default **Cancel**/**Confirm** buttons, whatever the `locale`.

### Dialog and bottom sheet

Set `mode="dialog"` for a centered dialog or `mode="bottomSheet"` for a sheet at the bottom of the screen. The selection is applied when the user taps **Confirm**; **Cancel** or tapping the backdrop discards it.

```tsx
const [date, setDate] = useState<Date>(new Date());
const [open, setOpen] = useState(false);

<Button title="Pick a date" onPress={() => setOpen(true)} />

<EthiopianDatePicker
  mode="bottomSheet" // or "dialog"
  visible={open}
  value={date}
  onChange={(newDate) => {
    setDate(newDate);
    setOpen(false);
  }}
  onClose={() => setOpen(false)}
  showTodayButton
/>;
```

Without `visible`, the picker manages its own visibility: open it with `defaultVisible` or the ref's `open()`.

### Date ranges

```tsx
import { EthiopianDatePicker, formatEthiopianDateRange, type EthiopianDateRange } from "react-native-ethiopian-date-picker";

const [range, setRange] = useState<EthiopianDateRange>({ startDate: null, endDate: null });

<Text>{formatEthiopianDateRange(range) || "No range"}</Text>
<EthiopianDatePicker selectionType="range" selectedRange={range} onRangeChange={setRange} />;
```

The first tap sets the start, the second sets the end; tapping a day before the start starts a new range. In a dialog or bottom sheet, `onRangeChange` fires once on **Confirm**.

### Amharic

Pass `locale="am"`. Labels use Amharic in the Ethiopian calendar; the Gregorian calendar stays in English.

```tsx
<EthiopianDatePicker locale="am" calendarSystem="EC" value={date} onChange={setDate} showTodayButton />
```

`todayButtonText`, `confirmText`, `cancelText` and `title` override the built-in labels (custom Confirm/Cancel text applies in the Ethiopian calendar).

### Limiting selectable dates

```tsx
<EthiopianDatePicker
  value={date}
  onChange={setDate}
  minimumDate={new Date()} // nothing before today
  maximumDate={new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)} // up to one year ahead
  disabledDates={(d) => d.getDay() === 0} // no Sundays (or pass an array of Dates)
/>
```

### Theming

Every key is optional. Setting `primaryColor` alone also recolors the selected day, range ends, today marker, Today button and Confirm button.

```tsx
const darkTheme = {
  primaryColor: "#3B82F6",
  backgroundColor: "#18181B",
  surfaceColor: "#27272A",
  textColor: "#FAFAFA",
  headerTextColor: "#FAFAFA",
  mutedTextColor: "#A1A1AA",
  weekdayTextColor: "#A1A1AA",
  rangeBackgroundColor: "#1E3A5F",
  rangeTextColor: "#BFDBFE",
  disabledTextColor: "#52525B",
  borderColor: "#27272A",
};

<EthiopianDatePicker theme={darkTheme} value={date} onChange={setDate} />;
```

The same `theme` works for `<EthiopianTimePicker />`. See [all theme keys](#ethiopiandatepickertheme). Pass the theme from a constant or `useMemo` so it isn't recreated on every render.

### Controlling the picker with a ref

```tsx
import { EthiopianDatePicker, type EthiopianDatePickerRef } from "react-native-ethiopian-date-picker";

const pickerRef = useRef<EthiopianDatePickerRef>(null);

<Button title="Open" onPress={() => pickerRef.current?.open?.()} />
<Button title="Today" onPress={() => pickerRef.current?.goToToday?.()} />
<EthiopianDatePicker ref={pickerRef} mode="dialog" defaultValue={new Date()} />;
```

See [ref methods](#ref-methods) for the full list.

### Time picker

```tsx
import { EthiopianTimePicker, formatEthiopianTime, type EthiopianTime } from "react-native-ethiopian-date-picker";

const [time, setTime] = useState<EthiopianTime>({ hours: 14, minutes: 30 });
const [open, setOpen] = useState(false);

<Text>{formatEthiopianTime(time, { locale: "am", useEthiopianConvention: true })}</Text> // "8:30 ከሰዓት"

<EthiopianTimePicker
  mode="dialog"
  visible={open}
  value={time}
  useEthiopianConvention
  locale="am"
  onChange={(newTime) => {
    setTime(newTime);
    setOpen(false);
  }}
  onClose={() => setOpen(false)}
/>;
```

- **Layout:** a large `HH : MM` display, a period bar (AM/PM, or ጠዋት/ከሰዓት/ማታ/ሌሊት) and one slider at a time. Tap the hours or minutes box to switch sliders. Drag (or tap the track) for big changes; use **−**/**+** for single steps.
- **Minutes:** one-minute steps by default; `minuteInterval` snaps to 5, 10, 15 or 30.
- **Hours:** run in time order — 12, 1 … 11 (or 00–23 with `is24Hour`) — so dragging right always moves later.
- **Ethiopian time** (`useEthiopianConvention`): the day starts at sunrise, so 06:00 is 12 ሰዓት ጠዋት and 12:00 is 6 ሰዓት ከሰዓት. Selecting an hour picks the period it belongs to.
- **Other layouts:** `pickerStyle="grid"` (tappable hour and minute chips) or `pickerStyle="stepper"` (up/down buttons).
- `onChange` receives `{ hours, minutes }` in 24-hour time and a `Date` set to that time today.

### Formatting dates and times

```tsx
import { formatEthiopianDate, formatEthiopianDateRange, formatEthiopianTime } from "react-native-ethiopian-date-picker";

const date = new Date(2026, 8, 25); // 25 September 2026 = 15 Meskerem 2019

formatEthiopianDate(date); // "15 Meskerem 2019"            (format: "medium", default)
formatEthiopianDate(date, { format: "short" }); // "15/01/2019"
formatEthiopianDate(date, { format: "long" }); // "Meskerem 15, 2019"
formatEthiopianDate(date, { format: "full" }); // "Friday, Meskerem 15, 2019"
formatEthiopianDate(date, { locale: "am", format: "full" }); // "ዓርብ, መስከረም 15, 2019"
formatEthiopianDate(date, { pattern: "YYYY-MM-DD" }); // "2019-01-15"
formatEthiopianDate({ year: 2019, month: 1, day: 15 }); // Ethiopian objects work too

formatEthiopianDateRange({ startDate: date, endDate: new Date(2026, 9, 2) }, { locale: "am" });
// "15 መስከረም 2019 – 22 መስከረም 2019"

formatEthiopianTime({ hours: 14, minutes: 30 }); // "2:30 PM"
formatEthiopianTime({ hours: 14, minutes: 30 }, { is24Hour: true }); // "14:30"
formatEthiopianTime({ hours: 14, minutes: 30 }, { locale: "am", useEthiopianConvention: true }); // "8:30 ከሰዓት"
```

| Pattern token | Output | Example |
| :--- | :--- | :--- |
| `YYYY` / `YY` | Ethiopian year | `2019` / `19` |
| `MMMM` / `MMM` | Month name, full / short | `Meskerem` / `Mes` (`መስከረም` / `መስ`) |
| `MM` / `M` | Month number, padded / plain (1–13) | `01` / `1` |
| `DD` / `D` | Day, padded / plain | `05` / `5` |
| `dddd` / `ddd` | Weekday, full / short | `Friday` / `Fri` (`ዓርብ` / `ዓር`) |

`formatEthiopianTime` options: `locale`, `is24Hour`, `useEthiopianConvention`, `includePeriod` (default `true`).

### Converting dates

```tsx
import {
  toEthiopian,
  toGregorian,
  isEthiopianLeapYear,
  getDaysInEthiopianMonth,
  isValidEthiopianDate,
  getEthiopianMonthGrid,
} from "react-native-ethiopian-date-picker";

toEthiopian(new Date(2026, 8, 25)); // { year: 2019, month: 1, day: 15 }
toGregorian({ year: 2019, month: 1, day: 15 }); // Date: 25 September 2026, local midnight

isEthiopianLeapYear(2019); // true  (year % 4 === 3, Pagumen has 6 days)
getDaysInEthiopianMonth(2019, 13); // 6
getDaysInEthiopianMonth(2018, 13); // 5

isValidEthiopianDate({ year: 2019, month: 13, day: 6 }); // true
isValidEthiopianDate({ year: 2018, month: 13, day: 6 }); // false (2018 is not a leap year)

getEthiopianMonthGrid(2019, 1); // [null × 5, 1, 2, …, 30]: leading nulls put day 1 under its weekday (Friday; weeks start on Sunday)
```

`toGregorian` throws on an invalid date; check with `isValidEthiopianDate` first when the input comes from users. Other helpers: `getEthiopianMonthName`, `getAllEthiopianMonths`, `getAllEthiopianWeekdays`, `isSameGregorianDay`, `isBeforeGregorianDay`, `isAfterGregorianDay`, `isBetweenGregorianDays`, `isToday`, and the low-level `gregorianToJdn`/`jdnToEthiopian`.

### Headless hook

Build your own UI with `useEthiopianDatePicker`. It takes the same props as `<EthiopianDatePicker />` and returns the displayed month, the selection and actions.

```tsx
import { useEthiopianDatePicker, getEthiopianMonthName, getDaysInEthiopianMonth } from "react-native-ethiopian-date-picker";

function CustomPicker() {
  const { displayedYear, displayedMonth, goToNextMonth, goToPreviousMonth, selectDay, isDayDisabled } =
    useEthiopianDatePicker({
      calendarSystem: "EC", // the hook also defaults to Gregorian
      defaultValue: new Date(),
      onChange: (date) => console.log(date),
    });

  const days = getDaysInEthiopianMonth(displayedYear, displayedMonth);

  return (
    <View>
      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <Pressable onPress={goToPreviousMonth}><Text>‹</Text></Pressable>
        <Text>{getEthiopianMonthName(displayedMonth)} {displayedYear}</Text>
        <Pressable onPress={goToNextMonth}><Text>›</Text></Pressable>
      </View>
      {Array.from({ length: days }, (_, i) => i + 1).map((day) => (
        <Pressable key={day} disabled={isDayDisabled(displayedYear, displayedMonth, day)} onPress={() => selectDay(day)}>
          <Text>{day}</Text>
        </Pressable>
      ))}
    </View>
  );
}
```

`displayedYear`/`displayedMonth` and `selectDay` use the active calendar (`calendarSystem`); the selection is always a Gregorian `Date`.

---

## API reference

### `<EthiopianDatePicker />` props

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `selectionType` | `"single" \| "range"` | `"single"` | Pick one date or a range. |
| `value` | `Date \| null` | — | Selected date (controlled, single). |
| `defaultValue` | `Date \| null` | today | Initial date when uncontrolled. |
| `onChange` | `(date: Date) => void` | — | Called with the selected date (on **Confirm** in a dialog or bottom sheet). |
| `selectedRange` | `EthiopianDateRange \| null` | — | Selected range (controlled). `{ startDate: Date \| null, endDate: Date \| null }`. |
| `defaultSelectedRange` | `EthiopianDateRange \| null` | empty | Initial range when uncontrolled. |
| `onRangeChange` | `(range: EthiopianDateRange) => void` | — | Called when the range changes (on **Confirm** in a dialog or bottom sheet). |
| `calendarSystem` | `"GC" \| "EC" \| "gregorian" \| "ethiopian"` | `"GC"` | Calendar shown in the grid. Controlled when used with `onCalendarSystemChange`. |
| `onCalendarSystemChange` | `(calendar: "EC" \| "GC") => void` | — | Called when the user switches calendars. |
| `locale` | `"en" \| "am"` | `"en"` | Language for Ethiopian-calendar labels and buttons. |
| `mode` | `"inline" \| "dialog" \| "bottomSheet"` | `"inline"` | Embedded, centered dialog, or bottom sheet. |
| `visible` | `boolean` | — | Shows the dialog or bottom sheet (controlled). |
| `defaultVisible` | `boolean` | `false` | Initial visibility when uncontrolled. |
| `onOpen` / `onClose` | `() => void` | — | Called when the dialog or bottom sheet opens / closes or is cancelled. |
| `minimumDate` / `maximumDate` | `Date` | — | Earliest / latest selectable date. |
| `disabledDates` | `Date[] \| ((date: Date) => boolean)` | — | Dates that can't be selected. |
| `showTodayButton` | `boolean` | `false` | Shows a **Today** button. |
| `todayButtonText` | `string` | "Today" / "ዛሬ" | Today button label. |
| `showSelectionHeader` | `boolean` | `true` | Shows the selected date in both calendars at the top. |
| `showSecondaryDates` | `boolean` | `false` | Shows the other calendar's day under each day number. |
| `title` | `string` | — | Dialog or bottom-sheet title. |
| `confirmText` / `cancelText` | `string` | "Confirm" / "Cancel" (አረጋግጥ / ይቅር) | Dialog button labels (used in the Ethiopian calendar). |
| `minYear` / `maxYear` | `number` | `1900` / `2100` | Year range in the month/year chooser. |
| `theme` | `EthiopianDatePickerTheme` | — | Color overrides. |
| `disabled` | `boolean` | `false` | Disables all interaction. |
| `style` | `ViewStyle` | — | Style for the calendar container. |
| `testID` | `string` | — | Prefix for test IDs (`<testID>-day-17`, `-next-month`, `-confirm-btn`, …). |

### `<EthiopianTimePicker />` props

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `value` | `Date \| EthiopianTime \| null` | — | Selected time (controlled). `EthiopianTime` is `{ hours: 0–23, minutes: 0–59 }`. |
| `defaultValue` | `Date \| EthiopianTime \| null` | now | Initial time when uncontrolled. |
| `onChange` | `(time: EthiopianTime, date: Date) => void` | — | Called with the 24-hour time and a `Date` set to it (on **Confirm** in a dialog or bottom sheet). |
| `mode` | `"inline" \| "dialog" \| "bottomSheet"` | `"inline"` | Embedded, centered dialog, or bottom sheet. |
| `pickerStyle` | `"slider" \| "grid" \| "stepper"` | `"slider"` | Sliders, tappable chips, or up/down steppers. |
| `is24Hour` | `boolean` | `false` | 24-hour time (no AM/PM). |
| `useEthiopianConvention` | `boolean` | `false` | Ethiopian time: hours counted from sunrise, with ጠዋት/ከሰዓት/ማታ/ሌሊት periods. |
| `minuteInterval` | `1 \| 5 \| 10 \| 15 \| 30` | `1` (slider), `5` (grid, stepper) | Minute step. |
| `locale` | `"en" \| "am"` | `"en"` | Language for labels and periods. |
| `visible` / `defaultVisible` | `boolean` | — / `false` | Dialog or bottom-sheet visibility (controlled / initial). |
| `onOpen` / `onClose` | `() => void` | — | Called when the dialog or bottom sheet opens / closes. |
| `title`, `confirmText`, `cancelText` | `string` | — / "Confirm" / "Cancel" | Dialog labels. |
| `theme` | `EthiopianDatePickerTheme` | — | Color overrides (same keys as the date picker). |
| `disabled` | `boolean` | `false` | Disables all interaction. |
| `style` | `ViewStyle` | — | Style for the container. |
| `testID` | `string` | `"eth-time-picker"` | Prefix for test IDs. |

### Ref methods

| Component | Method | Description |
| :--- | :--- | :--- |
| `EthiopianDatePicker` | `open()` / `close()` | Show / hide the dialog or bottom sheet. |
| | `goToToday()` | Show and select today. |
| | `goToDate(date)` | Show and select `date`. |
| | `setRange(range)` | Set the selected range. |
| `EthiopianTimePicker` | `open()` / `close()` | Show / hide the dialog or bottom sheet. |
| | `setTime({ hours, minutes })` | Set the time. |

### `EthiopianDatePickerTheme`

All keys are optional. Keys marked † default to `primaryColor`.

| Key | Default | Used for |
| :--- | :--- | :--- |
| `primaryColor` | `#01848a` | Accent: selected values, arrows, switches, buttons. |
| `backgroundColor` | `#FFFFFF` | Picker background. |
| `surfaceColor` | `#F3F4F6` | Switch tracks, buttons, month/year tiles. |
| `textColor` | `#111827` | Day numbers and values. |
| `headerTextColor` | `#111827` | Selected date and month title. |
| `mutedTextColor` | `#6B7280` | Secondary text. |
| `weekdayTextColor` | `#6B7280` | Weekday names. |
| `selectedDayBackgroundColor` † / `selectedDayTextColor` | primary / `#FFFFFF` | Selected day. |
| `rangeStartEndBackgroundColor` † / `rangeStartEndTextColor` | primary / `#FFFFFF` | First and last day of a range. |
| `rangeBackgroundColor` / `rangeTextColor` | `#E6F3F4` / `#01565A` | Days inside a range. |
| `todayTextColor` † / `todayBorderColor` † | primary | Today's date. |
| `todayButtonTextColor` † | primary | Today button. |
| `confirmButtonColor` † / `cancelButtonColor` | primary / `#6B7280` | Dialog buttons. |
| `disabledTextColor` / `disabledBackgroundColor` | `#D1D5DB` / `transparent` | Unavailable days. |
| `borderColor` | `#E5E7EB` | Divider lines. The calendar has no outer border; add one with `style`. |
| `borderRadius` | `16` | Corner radius of the picker container. |

---

## Upgrading from 1.x

Version 2 changes some defaults and names. Existing code keeps working, but check these:

| Change | What to do |
| :--- | :--- |
| The date picker opens in the **Gregorian** calendar. | Pass `calendarSystem="EC"` to start in the Ethiopian calendar (this also applies to `useEthiopianDatePicker`). |
| `mode="modal"` → `"dialog"`, `mode="sheet"` → `"bottomSheet"`. | The old values still work but are deprecated. |
| The time picker uses sliders; the clock dial is gone. | `pickerStyle="clock"` now shows the slider layout. Use `"grid"` or `"stepper"` for the other layouts. |
| The time picker's minute step is 1 in the slider layout. | Pass `minuteInterval={5}` for 5-minute steps. |
| Inline calendars have no outer border. | Add `style={{ borderWidth: 1, borderColor: "#E5E7EB" }}`. |
| The calendar switch moved from `CalendarHeader` to the new selection header. | Only affects custom layouts built from `CalendarHeader`. |
| Dialogs and bottom sheets fade in. | — |

---

## Ethiopian calendar overview

The Ethiopian calendar (የኢትዮጵያ ዘመን አቆጣጠር) has **12 months of 30 days** plus **Pagumen**, a 13th month of **5 days** (6 in a leap year).

- **Leap years** occur every 4 years without exception (`year % 4 === 3`).
- **New Year (Enkutatash)** is on 11 September, or 12 September in the year before a Gregorian leap year.
- The year number is **7 or 8 years behind** the Gregorian year (8 between New Year and 31 December).

| # | Month | አማርኛ | Days |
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

Bug reports, ideas and pull requests are welcome on [GitHub](https://github.com/kashumaku/react-native-ethiopian-date-picker) ([issues](https://github.com/kashumaku/react-native-ethiopian-date-picker/issues)).

```bash
npm install
npm test          # unit and component tests
npm run typecheck
npm run lint
npm start         # demo app (Expo)
```

1. Fork the repository and create a branch (`git checkout -b feature/my-feature`).
2. Make your change with tests.
3. Open a pull request.

---

## License

MIT — see [LICENSE](LICENSE).
