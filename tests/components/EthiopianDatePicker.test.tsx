import React from "react";
import ReactTestRenderer, { act } from "react-test-renderer";
import { EthiopianDatePicker } from "../../src/components/EthiopianDatePicker";
import { toEthiopian } from "../../src/conversion/gregorianToEthiopian";

describe("EthiopianDatePicker Component", () => {
  const sampleDate = new Date(2026, 8, 25); // September 25, 2026 -> 15 Meskerem 2019

  it("should render inline calendar with default or initial value", () => {
    let tree: any;
    act(() => {
      tree = ReactTestRenderer.create(
        <EthiopianDatePicker calendarSystem="EC" value={sampleDate} testID="eth-picker" />,
      );
    });

    const root = tree.root;
    // Month/Year header button exists
    const toggleBtn = root.findByProps({ testID: "eth-picker-toggle-selector" });
    expect(toggleBtn).toBeTruthy();

    // Day 15 should be selected
    const day15 = root.findByProps({ testID: "eth-picker-day-15" });
    expect(day15).toBeTruthy();
    expect(day15.props.accessibilityState?.selected).toBe(true);
  });

  it("should expose Gregorian and Ethiopian calendar tabs and report changes", () => {
    const handleCalendarChange = jest.fn();
    let tree: any;
    act(() => {
      tree = ReactTestRenderer.create(
        <EthiopianDatePicker
          value={sampleDate}
          calendarSystem="EC"
          onCalendarSystemChange={handleCalendarChange}
          testID="eth-picker"
        />,
      );
    });

    const root = tree.root;
    const gregorianTab = root.findByProps({ testID: "eth-picker-calendar-gregorian" });
    const ethiopianTab = root.findByProps({ testID: "eth-picker-calendar-ethiopian" });
    expect(ethiopianTab.props.accessibilityState?.selected).toBe(true);
    expect(gregorianTab.props.accessibilityState?.selected).toBe(false);

    act(() => {
      gregorianTab.props.onPress();
    });
    expect(handleCalendarChange).toHaveBeenCalledWith("GC");
  });

  it("should support uncontrolled mode with defaultValue", () => {
    const handleChange = jest.fn();
    let tree: any;
    act(() => {
      tree = ReactTestRenderer.create(
        <EthiopianDatePicker
          calendarSystem="EC"
          defaultValue={sampleDate}
          onChange={handleChange}
          testID="eth-picker"
        />,
      );
    });

    const root = tree.root;
    const day15 = root.findByProps({ testID: "eth-picker-day-15" });
    expect(day15).toBeTruthy();
    expect(day15.props.accessibilityState?.selected).toBe(true);
  });

  it("should select a day and trigger onChange in inline mode", () => {
    const handleChange = jest.fn();
    let tree: any;
    act(() => {
      tree = ReactTestRenderer.create(
        <EthiopianDatePicker
          calendarSystem="EC"
          value={sampleDate}
          onChange={handleChange}
          testID="eth-picker"
        />,
      );
    });

    const root = tree.root;
    // Select day 20 Meskerem
    const day20 = root.findByProps({ testID: "eth-picker-day-20" });
    act(() => {
      day20.props.onPress();
    });

    expect(handleChange).toHaveBeenCalledTimes(1);
    const calledDate: Date = handleChange.mock.calls[0][0];
    const ethCalled = toEthiopian(calledDate);
    expect(ethCalled).toEqual({ year: 2019, month: 1, day: 20 });
  });

  it("should navigate to next month and previous month", () => {
    let tree: any;
    act(() => {
      tree = ReactTestRenderer.create(
        <EthiopianDatePicker calendarSystem="EC" value={sampleDate} testID="eth-picker" />,
      );
    });

    const root = tree.root;
    const nextBtn = root.findByProps({ testID: "eth-picker-next-month" });
    act(() => {
      nextBtn.props.onPress();
    });

    // Should now show Tikimt header
    const toggleBtn = root.findByProps({ testID: "eth-picker-toggle-selector" });
    expect(toggleBtn.props.accessibilityLabel).toMatch(/Tikimt 2019/i);

    const prevBtn = root.findByProps({ testID: "eth-picker-prev-month" });
    act(() => {
      prevBtn.props.onPress();
    });

    expect(toggleBtn.props.accessibilityLabel).toMatch(/Meskerem 2019/i);
  });

  it("should navigate across year boundary (Meskerem prev -> Pagumen previous year)", () => {
    let tree: any;
    act(() => {
      tree = ReactTestRenderer.create(
        <EthiopianDatePicker calendarSystem="EC" value={sampleDate} testID="eth-picker" />,
      );
    });

    const root = tree.root;
    const prevBtn = root.findByProps({ testID: "eth-picker-prev-month" });
    act(() => {
      prevBtn.props.onPress(); // Meskerem 2019 -> Pagumen 2018
    });

    const toggleBtn = root.findByProps({ testID: "eth-picker-toggle-selector" });
    expect(toggleBtn.props.accessibilityLabel).toMatch(/Pagumen 2018/i);
  });

  it("should render localized Amharic headers and day labels when locale='am'", () => {
    let tree: any;
    act(() => {
      tree = ReactTestRenderer.create(
        <EthiopianDatePicker
          calendarSystem="EC"
          value={sampleDate}
          locale="am"
          testID="eth-picker"
        />,
      );
    });

    const root = tree.root;
    const toggleBtn = root.findByProps({ testID: "eth-picker-toggle-selector" });
    expect(toggleBtn.props.accessibilityLabel).toMatch(/መስከረም 2019/i);

    const day15 = root.findByProps({ testID: "eth-picker-day-15" });
    expect(day15.props.accessibilityLabel).toMatch(/15 መስከረም 2019/i);
  });

  it("should respect minimumDate and disable earlier dates", () => {
    const minDate = new Date(2026, 8, 20); // 10 Meskerem 2019
    const handleChange = jest.fn();
    let tree: any;
    act(() => {
      tree = ReactTestRenderer.create(
        <EthiopianDatePicker
          calendarSystem="EC"
          value={sampleDate}
          minimumDate={minDate}
          onChange={handleChange}
          testID="eth-picker"
        />,
      );
    });

    const root = tree.root;
    // Day 5 Meskerem is before minDate (Day 10)
    const day5 = root.findByProps({ testID: "eth-picker-day-5" });
    expect(day5.props.accessibilityState?.disabled).toBe(true);

    act(() => {
      if (day5.props.onPress) {
        day5.props.onPress();
      }
    });
    expect(handleChange).not.toHaveBeenCalled();
  });

  it("should respect maximumDate and disable later dates", () => {
    const maxDate = new Date(2026, 8, 26); // 16 Meskerem 2019
    const handleChange = jest.fn();
    let tree: any;
    act(() => {
      tree = ReactTestRenderer.create(
        <EthiopianDatePicker
          calendarSystem="EC"
          value={sampleDate}
          maximumDate={maxDate}
          onChange={handleChange}
          testID="eth-picker"
        />,
      );
    });

    const root = tree.root;
    // Day 25 Meskerem is after maxDate (Day 16)
    const day25 = root.findByProps({ testID: "eth-picker-day-25" });
    expect(day25.props.accessibilityState?.disabled).toBe(true);

    act(() => {
      if (day25.props.onPress) {
        day25.props.onPress();
      }
    });
    expect(handleChange).not.toHaveBeenCalled();
  });

  it("should support disabledDates predicate function", () => {
    const handleChange = jest.fn();
    let tree: any;
    act(() => {
      tree = ReactTestRenderer.create(
        <EthiopianDatePicker
          calendarSystem="EC"
          value={sampleDate}
          disabledDates={(date: Date) => date.getDay() === 0}
          onChange={handleChange}
          testID="eth-picker"
        />,
      );
    });

    const root = tree.root;
    // September 27, 2026 is a Sunday (17 Meskerem 2019)
    const day17 = root.findByProps({ testID: "eth-picker-day-17" });
    expect(day17.props.accessibilityState?.disabled).toBe(true);

    act(() => {
      if (day17.props.onPress) {
        day17.props.onPress();
      }
    });
    expect(handleChange).not.toHaveBeenCalled();
  });

  it("should support Today button shortcut", () => {
    const handleChange = jest.fn();
    let tree: any;
    act(() => {
      tree = ReactTestRenderer.create(
        <EthiopianDatePicker
          calendarSystem="EC"
          value={new Date(2020, 0, 1)}
          showTodayButton
          onChange={handleChange}
          testID="eth-picker"
        />,
      );
    });

    const root = tree.root;
    const todayBtn = root.findByProps({ testID: "eth-picker-today-btn" });
    act(() => {
      todayBtn.props.onPress();
    });

    expect(handleChange).toHaveBeenCalledTimes(1);
    const todayCalled: Date = handleChange.mock.calls[0][0];
    const now = new Date();
    expect(todayCalled.getDate()).toBe(now.getDate());
    expect(todayCalled.getMonth()).toBe(now.getMonth());
    expect(todayCalled.getFullYear()).toBe(now.getFullYear());
  });

  it("should handle Month/Year selector toggle and month selection", () => {
    let tree: any;
    act(() => {
      tree = ReactTestRenderer.create(
        <EthiopianDatePicker calendarSystem="EC" value={sampleDate} testID="eth-picker" />,
      );
    });

    const root = tree.root;
    // Open selector
    const toggleBtn = root.findByProps({ testID: "eth-picker-toggle-selector" });
    act(() => {
      toggleBtn.props.onPress();
    });

    // Select month 3 (Hidar)
    const hidarBtn = root.findByProps({ testID: "eth-picker-month-btn-3" });
    act(() => {
      hidarBtn.props.onPress();
    });

    // Header should now show Hidar
    const updatedToggleBtn = root.findByProps({ testID: "eth-picker-toggle-selector" });
    expect(updatedToggleBtn.props.accessibilityLabel).toMatch(/Hidar 2019/i);
  });

  it("should operate correctly in Modal mode with Cancel and Confirm", () => {
    const handleChange = jest.fn();
    let tree: any;
    act(() => {
      tree = ReactTestRenderer.create(
        <EthiopianDatePicker
          calendarSystem="EC"
          mode="dialog"
          visible={true}
          value={sampleDate}
          onChange={handleChange}
          testID="eth-picker"
        />,
      );
    });

    const root = tree.root;
    // Modal should be visible
    expect(root.findByProps({ testID: "eth-picker-modal" })).toBeTruthy();

    // Select Day 22 Meskerem (draft)
    const day22 = root.findByProps({ testID: "eth-picker-day-22" });
    act(() => {
      day22.props.onPress();
    });
    expect(handleChange).not.toHaveBeenCalled();

    // Confirm
    const confirmBtn = root.findByProps({ testID: "eth-picker-confirm-btn" });
    act(() => {
      confirmBtn.props.onPress();
    });

    expect(handleChange).toHaveBeenCalledTimes(1);
    const resultEth = toEthiopian(handleChange.mock.calls[0][0]);
    expect(resultEth).toEqual({ year: 2019, month: 1, day: 22 });
  });

  it("should discard draft selection on Modal Cancel", () => {
    const handleChange = jest.fn();
    const handleClose = jest.fn();
    let tree: any;
    act(() => {
      tree = ReactTestRenderer.create(
        <EthiopianDatePicker
          calendarSystem="EC"
          mode="dialog"
          visible={true}
          value={sampleDate}
          onChange={handleChange}
          onClose={handleClose}
          testID="eth-picker"
        />,
      );
    });

    const root = tree.root;
    const day28 = root.findByProps({ testID: "eth-picker-day-28" });
    act(() => {
      day28.props.onPress();
    });

    const cancelBtn = root.findByProps({ testID: "eth-picker-cancel-btn" });
    act(() => {
      cancelBtn.props.onPress();
    });

    expect(handleChange).not.toHaveBeenCalled();
    expect(handleClose).toHaveBeenCalled();
  });

  it("should support defaultVisible in uncontrolled modal mode", () => {
    let tree: any;
    act(() => {
      tree = ReactTestRenderer.create(
        <EthiopianDatePicker
          calendarSystem="EC"
          mode="dialog"
          defaultVisible={true}
          value={sampleDate}
          testID="eth-picker"
        />,
      );
    });

    const root = tree.root;
    expect(root.findByProps({ testID: "eth-picker-modal" })).toBeTruthy();
  });

  it("should support imperative ref open and close in modal mode", () => {
    const ref = React.createRef<any>();
    let tree: any;
    act(() => {
      tree = ReactTestRenderer.create(
        <EthiopianDatePicker
          calendarSystem="EC"
          ref={ref}
          mode="dialog"
          value={sampleDate}
          testID="eth-picker"
        />,
      );
    });

    const root = tree.root;
    const modal = root.findByProps({ testID: "eth-picker-modal" });
    expect(modal.props.visible).toBe(false);

    act(() => {
      ref.current.open();
    });
    expect(modal.props.visible).toBe(true);

    act(() => {
      ref.current.close();
    });
    expect(modal.props.visible).toBe(false);
  });

  it("should render correctly in sheet mode with fade animation and handle bar", () => {
    let tree: any;
    act(() => {
      tree = ReactTestRenderer.create(
        <EthiopianDatePicker
          calendarSystem="EC"
          mode="bottomSheet"
          visible={true}
          value={sampleDate}
          testID="eth-picker"
        />,
      );
    });

    const root = tree.root;
    const modal = root.findByProps({ testID: "eth-picker-modal" });
    expect(modal).toBeTruthy();
    expect(modal.props.animationType).toBe("fade");
    expect(root.findByProps({ testID: "eth-picker-sheet-handle" })).toBeTruthy();
    expect(root.findByProps({ testID: "eth-picker-backdrop" })).toBeTruthy();
  });

  it("should select date and fire onChange on Confirm in sheet mode", () => {
    const handleChange = jest.fn();
    const handleClose = jest.fn();
    let tree: any;
    act(() => {
      tree = ReactTestRenderer.create(
        <EthiopianDatePicker
          calendarSystem="EC"
          mode="bottomSheet"
          visible={true}
          value={sampleDate}
          onChange={handleChange}
          onClose={handleClose}
          testID="eth-picker"
        />,
      );
    });

    const root = tree.root;
    const day22 = root.findByProps({ testID: "eth-picker-day-22" });
    act(() => {
      day22.props.onPress();
    });

    expect(handleChange).not.toHaveBeenCalled();

    const confirmBtn = root.findByProps({ testID: "eth-picker-confirm-btn" });
    act(() => {
      confirmBtn.props.onPress();
    });

    expect(handleChange).toHaveBeenCalledTimes(1);
    const resultEth = toEthiopian(handleChange.mock.calls[0][0]);
    expect(resultEth).toEqual({ year: 2019, month: 1, day: 22 });
    expect(handleClose).toHaveBeenCalled();
  });

  it("should close sheet on backdrop click and discard draft", () => {
    const handleChange = jest.fn();
    const handleClose = jest.fn();
    let tree: any;
    act(() => {
      tree = ReactTestRenderer.create(
        <EthiopianDatePicker
          calendarSystem="EC"
          mode="bottomSheet"
          visible={true}
          value={sampleDate}
          onChange={handleChange}
          onClose={handleClose}
          testID="eth-picker"
        />,
      );
    });

    const root = tree.root;
    const day22 = root.findByProps({ testID: "eth-picker-day-22" });
    act(() => {
      day22.props.onPress();
    });

    const backdrop = root.findByProps({ testID: "eth-picker-backdrop" });
    act(() => {
      backdrop.props.onPress();
    });

    expect(handleChange).not.toHaveBeenCalled();
    expect(handleClose).toHaveBeenCalled();
  });

  it("should support imperative ref open and close in sheet mode", () => {
    const ref = React.createRef<any>();
    let tree: any;
    act(() => {
      tree = ReactTestRenderer.create(
        <EthiopianDatePicker
          calendarSystem="EC"
          ref={ref}
          mode="bottomSheet"
          value={sampleDate}
          testID="eth-picker"
        />,
      );
    });

    const root = tree.root;
    const modal = root.findByProps({ testID: "eth-picker-modal" });
    expect(modal.props.visible).toBe(false);

    act(() => {
      ref.current.open();
    });
    expect(modal.props.visible).toBe(true);

    act(() => {
      ref.current.close();
    });
    expect(modal.props.visible).toBe(false);
  });

  describe("switching calendar systems", () => {
    const findSelectedDays = (root: any) =>
      root.findAll(
        (node: any) =>
          typeof node.type === "string" &&
          typeof node.props.testID === "string" &&
          /^eth-picker-day-\d+$/.test(node.props.testID) &&
          node.props.accessibilityState?.selected === true,
      );

    it("keeps the selected day in view when it falls in a different month of the other calendar", () => {
      // January 3, 2027 = 25 Tahsas 2019 (Tahsas starts on December 10)
      const selected = new Date(2027, 0, 3);
      let tree: any;
      act(() => {
        tree = ReactTestRenderer.create(
          <EthiopianDatePicker defaultValue={selected} testID="eth-picker" />,
        );
      });
      const root = tree.root;
      expect(findSelectedDays(root)[0].props.accessibilityLabel).toContain("3 January 2027");

      act(() => {
        root.findByProps({ testID: "eth-picker-calendar-ethiopian" }).props.onPress();
      });
      const ethSelected = findSelectedDays(root);
      expect(ethSelected).toHaveLength(1);
      expect(ethSelected[0].props.accessibilityLabel).toContain("25 Tahsas 2019");

      // Back to Gregorian: must open January (not December, where 1 Tahsas falls)
      act(() => {
        root.findByProps({ testID: "eth-picker-calendar-gregorian" }).props.onPress();
      });
      const gregSelected = findSelectedDays(root);
      expect(gregSelected).toHaveLength(1);
      expect(gregSelected[0].props.accessibilityLabel).toContain("3 January 2027");
    });

    it("preserves the unconfirmed draft selection in modal mode", () => {
      const handleChange = jest.fn();
      let tree: any;
      act(() => {
        tree = ReactTestRenderer.create(
          <EthiopianDatePicker
            mode="dialog"
            visible={true}
            value={sampleDate}
            onChange={handleChange}
            testID="eth-picker"
          />,
        );
      });
      const root = tree.root;

      // Draft-select September 12, 2026 = 2 Meskerem 2019
      act(() => {
        root.findByProps({ testID: "eth-picker-day-12" }).props.onPress();
      });
      act(() => {
        root.findByProps({ testID: "eth-picker-calendar-ethiopian" }).props.onPress();
      });

      const selectedDays = findSelectedDays(root);
      expect(selectedDays).toHaveLength(1);
      expect(selectedDays[0].props.accessibilityLabel).toContain("2 Meskerem 2019");

      act(() => {
        root.findByProps({ testID: "eth-picker-confirm-btn" }).props.onPress();
      });
      expect(toEthiopian(handleChange.mock.calls[0][0])).toEqual({ year: 2019, month: 1, day: 2 });
    });
  });

  it("should default to the Gregorian calendar", () => {
    let tree: any;
    act(() => {
      tree = ReactTestRenderer.create(
        <EthiopianDatePicker value={sampleDate} testID="eth-picker" />,
      );
    });
    const root = tree.root;
    expect(
      root.findByProps({ testID: "eth-picker-calendar-gregorian" }).props.accessibilityState
        ?.selected,
    ).toBe(true);
    expect(
      root.findByProps({ testID: "eth-picker-toggle-selector" }).props.accessibilityLabel,
    ).toMatch(/September 2026/);
    // September 25, 2026 is selected in the Gregorian grid
    expect(
      root.findByProps({ testID: "eth-picker-day-25" }).props.accessibilityState?.selected,
    ).toBe(true);
  });

  it("should fade the centered modal in and out", () => {
    let tree: any;
    act(() => {
      tree = ReactTestRenderer.create(
        <EthiopianDatePicker mode="dialog" visible value={sampleDate} testID="eth-picker" />,
      );
    });
    expect(tree.root.findByProps({ testID: "eth-picker-modal" }).props.animationType).toBe("fade");
  });

  it("should render the inline calendar without a border", () => {
    let tree: any;
    act(() => {
      tree = ReactTestRenderer.create(
        <EthiopianDatePicker value={sampleDate} testID="eth-picker" />,
      );
    });
    const container = tree.root.find(
      (n: any) => typeof n.type === "string" && n.props.testID === "eth-picker",
    );
    const flat = Object.assign({}, ...[container.props.style].flat(Infinity).filter(Boolean));
    expect(flat.borderWidth ?? 0).toBe(0);
  });

  describe("presentation modes", () => {
    const renderWith = (mode: any) => {
      let tree: any;
      act(() => {
        tree = ReactTestRenderer.create(
          <EthiopianDatePicker mode={mode} visible value={sampleDate} testID="eth-picker" />,
        );
      });
      return tree.root;
    };
    const hasSheetHandle = (root: any) =>
      root.findAll((n: any) => n.props.testID === "eth-picker-sheet-handle").length > 0;

    it.each([
      ["dialog", false],
      ["bottomSheet", true],
      ["modal", false], // deprecated alias of "dialog"
      ["sheet", true], // deprecated alias of "bottomSheet"
    ])("mode=%s shows an overlay (bottom sheet: %s)", (mode, isSheet) => {
      const root = renderWith(mode);
      expect(root.findByProps({ testID: "eth-picker-modal" })).toBeTruthy();
      expect(root.findByProps({ testID: "eth-picker-confirm-btn" })).toBeTruthy();
      expect(hasSheetHandle(root)).toBe(isSheet);
    });

    it("renders inline without an overlay", () => {
      const root = renderWith("inline");
      expect(() => root.findByProps({ testID: "eth-picker-modal" })).toThrow();
    });
  });
});
