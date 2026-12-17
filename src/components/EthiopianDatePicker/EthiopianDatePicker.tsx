import React, { forwardRef, useImperativeHandle, useMemo } from "react";
import { View, Text, Pressable } from "react-native";
import { useEthiopianDatePicker } from "../../hooks/useEthiopianDatePicker";
import { getLocalization } from "../../localization";
import { CalendarHeader } from "./CalendarHeader";
import { SelectionHeader } from "./SelectionHeader";
import { WeekdayHeader } from "./WeekdayHeader";
import { CalendarGrid } from "./CalendarGrid";
import { MonthYearSelector } from "./MonthYearSelector";
import { DatePickerModal } from "./DatePickerModal";
import { resolveTheme, styles } from "./styles";
import { normalizePresentation } from "../../utils/presentation";
import type { EthiopianDatePickerProps, EthiopianDatePickerRef } from "../../types";

export const EthiopianDatePicker = forwardRef<EthiopianDatePickerRef, EthiopianDatePickerProps>(
  (props, ref) => {
    const {
      selectionType = "single",
      locale = "en",
      mode = "inline",
      showTodayButton = false,
      showSecondaryDates = false,
      showSelectionHeader = true,
      todayButtonText,
      title,
      confirmText,
      cancelText,
      disabled = false,
      style,
      theme: customTheme,
      minYear = 1900,
      maxYear = 2100,
      testID,
    } = props;

    // Memoized so the memoized header/grid/day components don't re-render on every parent render.
    const presentation = normalizePresentation(mode);
    const resolvedTheme = useMemo(() => resolveTheme(customTheme), [customTheme]);

    const {
      selectedDate,
      selectedRange,
      calendarSystem,
      changeCalendarSystem,
      displayedYear,
      displayedMonth,
      isMonthYearSelectorOpen,
      isModalVisible,
      isDayDisabled,
      goToNextMonth,
      goToPreviousMonth,
      setMonthAndYear,
      selectDay,
      goToToday,
      goToDate,
      openModal,
      closeModal,
      confirmDraft,
      cancelDraft,
      setRange,
      toggleMonthYearSelector,
    } = useEthiopianDatePicker(props);
    // Gregorian mode uses English calendar labels even when the Ethiopian locale is Amharic.
    const displayLocale = calendarSystem === "gregorian" ? "en" : locale;
    const dict = getLocalization(displayLocale);

    useImperativeHandle(ref, () => ({
      open: openModal,
      close: closeModal,
      goToToday,
      goToDate,
      setRange,
    }));

    const renderCalendarContent = (isInsideModal = false) => (
      <View
        style={[
          styles.container,
          {
            backgroundColor: resolvedTheme.backgroundColor,
            borderRadius: resolvedTheme.borderRadius,
          },
          isInsideModal && styles.modalCalendarContainer,
          style,
        ]}
        testID={testID}
        accessibilityRole="none"
      >
        <SelectionHeader
          calendarSystem={calendarSystem}
          onCalendarSystemChange={changeCalendarSystem}
          selectionType={selectionType}
          selectedDate={selectedDate}
          selectedRange={selectedRange}
          locale={locale}
          theme={resolvedTheme}
          showSelection={showSelectionHeader}
          disabled={disabled}
          testID={testID}
        />

        <CalendarHeader
          year={displayedYear}
          month={displayedMonth}
          calendarSystem={calendarSystem}
          onCalendarSystemChange={changeCalendarSystem}
          locale={displayLocale}
          theme={resolvedTheme}
          onPreviousMonth={goToPreviousMonth}
          onNextMonth={goToNextMonth}
          onToggleMonthYearSelector={toggleMonthYearSelector}
          isMonthYearSelectorOpen={isMonthYearSelectorOpen}
          disabled={disabled}
          testID={testID}
        />

        {isMonthYearSelectorOpen ? (
          <MonthYearSelector
            currentYear={displayedYear}
            currentMonth={displayedMonth}
            calendarSystem={calendarSystem}
            onSelect={setMonthAndYear}
            locale={displayLocale}
            theme={resolvedTheme}
            minYear={minYear}
            maxYear={maxYear}
            testID={testID}
          />
        ) : (
          <>
            <WeekdayHeader locale={displayLocale} theme={resolvedTheme} />
            <CalendarGrid
              year={displayedYear}
              month={displayedMonth}
              calendarSystem={calendarSystem}
              selectionType={selectionType}
              selectedDate={selectedDate}
              selectedRange={selectedRange}
              onSelectDay={selectDay}
              isDayDisabled={isDayDisabled}
              showSecondaryDates={showSecondaryDates}
              secondaryLocale={locale}
              locale={displayLocale}
              theme={resolvedTheme}
              testID={testID}
            />
          </>
        )}

        {showTodayButton && presentation === "inline" && (
          <View style={[styles.footer, { borderTopColor: resolvedTheme.borderColor }]}>
            <Pressable
              testID={testID ? `${testID}-today-btn` : undefined}
              accessibilityRole="button"
              accessibilityLabel={todayButtonText ?? dict.today}
              disabled={disabled}
              onPress={goToToday}
              style={[styles.todayButton]}
            >
              <Text style={[styles.todayButtonText, { color: resolvedTheme.todayButtonTextColor }]}>
                {todayButtonText ?? dict.today}
              </Text>
            </Pressable>
          </View>
        )}
      </View>
    );

    if (presentation !== "inline") {
      return (
        <DatePickerModal
          visible={isModalVisible}
          presentationMode={presentation}
          selectionType={selectionType}
          onClose={cancelDraft}
          onConfirm={confirmDraft}
          title={title}
          confirmText={calendarSystem === "gregorian" ? undefined : confirmText}
          cancelText={calendarSystem === "gregorian" ? undefined : cancelText}
          showTodayButton={showTodayButton}
          todayButtonText={todayButtonText}
          onToday={goToToday}
          disabled={disabled}
          locale={displayLocale}
          theme={resolvedTheme}
          testID={testID}
        >
          {renderCalendarContent(true)}
        </DatePickerModal>
      );
    }

    return renderCalendarContent();
  },
);

EthiopianDatePicker.displayName = "EthiopianDatePicker";
