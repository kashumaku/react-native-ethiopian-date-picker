import React from "react";
import ReactTestRenderer, { act } from "react-test-renderer";
import { EthiopianDatePicker } from "../../src/components/EthiopianDatePicker";
import {
  formatHeadlineDate,
  formatHeadlineRange,
} from "../../src/components/EthiopianDatePicker/dateLabels";

const dec17 = new Date(2026, 11, 17); // Thu, Tahsas 8, 2019

describe("date labels", () => {
  it("formats a headline date in either calendar", () => {
    expect(formatHeadlineDate(dec17, "gregorian", "am")).toBe("Thu, Dec 17, 2026");
    expect(formatHeadlineDate(dec17, "ethiopian", "en")).toBe("Thu, Tah 8, 2019");
    expect(formatHeadlineDate(dec17, "ethiopian", "am")).toBe("ሐሙ, ታኅ 8, 2019");
  });

  it("formats ranges compactly", () => {
    const d = (m: number, day: number, y = 2026) => new Date(y, m - 1, day);
    expect(formatHeadlineRange(d(12, 17), d(12, 24), "gregorian", "en")).toBe("Dec 17 – 24, 2026");
    expect(formatHeadlineRange(d(12, 28), d(12, 31), "gregorian", "en")).toBe("Dec 28 – 31, 2026");
    expect(formatHeadlineRange(d(12, 28), d(1, 3, 2027), "gregorian", "en")).toBe(
      "Dec 28, 2026 – Jan 3, 2027",
    );
    // Same span in the Ethiopian calendar stays within Tahsas 2019
    expect(formatHeadlineRange(d(12, 28), d(1, 3, 2027), "ethiopian", "en")).toBe(
      "Tah 19 – 25, 2019",
    );
    expect(formatHeadlineRange(d(11, 30), d(12, 12), "gregorian", "en")).toBe(
      "Nov 30 – Dec 12, 2026",
    );
    expect(formatHeadlineRange(d(12, 17), null, "gregorian", "en")).toBe("Dec 17, 2026");
    expect(formatHeadlineRange(d(12, 17), d(12, 17), "gregorian", "en")).toBe("Dec 17, 2026");
  });
});

describe("redesigned date picker", () => {
  const render = (props: Record<string, unknown> = {}) => {
    let tree: any;
    act(() => {
      tree = ReactTestRenderer.create(<EthiopianDatePicker value={dec17} testID="p" {...props} />);
    });
    return tree.root;
  };
  const textOf = (root: any, id: string) =>
    root.find((n: any) => n.type === "Text" && n.props.testID === id).props.children;
  const day = (root: any, n: number) =>
    root.find((x: any) => x.type === "Pressable" && x.props.testID === `p-day-${n}`);

  it("shows the selected date in both calendars at the top", () => {
    const root = render();
    expect(textOf(root, "p-selection-primary")).toBe("Thu, Dec 17, 2026");
    expect(textOf(root, "p-selection-secondary")).toBe("Thu, Tah 8, 2019");
  });

  it("puts the active calendar first after switching", () => {
    const root = render({ calendarSystem: "EC", locale: "am" });
    expect(textOf(root, "p-selection-primary")).toBe("ሐሙ, ታኅ 8, 2019");
    expect(textOf(root, "p-selection-secondary")).toBe("Thu, Dec 17, 2026");
  });

  it("shows only the day number by default, but speaks both dates", () => {
    const root = render();
    expect(day(root, 17).findAll((x: any) => x.type === "Text")).toHaveLength(1);
    expect(day(root, 17).props.accessibilityLabel).toMatch(
      /^17 December 2026, 8 Tahsas 2019(, Today)?$/,
    );
  });

  it("shows the other calendar's day under each day when enabled", () => {
    const root = render({ showSecondaryDates: true });
    const cellTexts = (n: number) =>
      day(root, n)
        .findAll((x: any) => x.type === "Text")
        .map((t: any) => t.props.children);
    expect(cellTexts(17)).toEqual([17, "8"]); // Tahsas 8
    expect(cellTexts(10)).toEqual([10, "Tah 1"]); // Tahsas begins on Dec 10
    expect(day(root, 17).props.accessibilityLabel).toMatch(
      /^17 December 2026, 8 Tahsas 2019(, Today)?$/,
    );
  });

  it("shows Gregorian days under Ethiopian days", () => {
    const root = render({ calendarSystem: "EC", showSecondaryDates: true });
    const texts = day(root, 8)
      .findAll((x: any) => x.type === "Text")
      .map((t: any) => t.props.children);
    expect(texts).toEqual([8, "17"]);
    // Tahsas 23, 2019 = January 1, 2027
    expect(
      day(root, 23)
        .findAll((x: any) => x.type === "Text")
        .map((t: any) => t.props.children),
    ).toEqual([23, "Jan 1"]);
  });

  it("can hide the selection headline", () => {
    const root = render({ showSelectionHeader: false });
    expect(day(root, 17).findAll((x: any) => x.type === "Text")).toHaveLength(1);
    expect(root.findAll((n: any) => n.props.testID === "p-selection-primary")).toHaveLength(0);
    // the calendar switch is still available
    expect(root.findByProps({ testID: "p-calendar-ethiopian" })).toBeTruthy();
  });

  it("summarises a range selection in the header", () => {
    const root = render({
      selectionType: "range",
      selectedRange: { startDate: new Date(2026, 11, 28), endDate: new Date(2027, 0, 3) },
    });
    expect(textOf(root, "p-selection-primary")).toBe("Dec 28, 2026 – Jan 3, 2027");
    expect(textOf(root, "p-selection-secondary")).toBe("Tah 19 – 25, 2019");
  });

  it("shows a placeholder when nothing is selected", () => {
    const root = render({ value: null });
    expect(textOf(root, "p-selection-primary")).toBe("Select Date");
    expect(root.findAll((n: any) => n.props.testID === "p-selection-secondary")).toHaveLength(0);
  });

  it("does not show a title above the selected date", () => {
    const root = render();
    const header = root.find((n: any) => n.props.testID === "p-selection-header");
    const texts = header.findAll((n: any) => n.type === "Text").map((t: any) => t.props.children);
    expect(texts).not.toContain("SELECT DATE");
    expect(texts[0]).toBe("Thu, Dec 17, 2026");
  });

  it("draws a large chevron on the month/year opener that flips when open", () => {
    const root = render();
    const rotation = () =>
      root
        .find((n: any) => n.type === "View" && n.props.testID === "p-selector-chevron")
        .props.style.flat()
        .find((s: any) => s?.transform)
        .transform.find((t: any) => t.rotate).rotate;
    expect(rotation()).toBe("45deg"); // pointing down
    act(() => {
      root.findByProps({ testID: "p-toggle-selector" }).props.onPress();
    });
    expect(rotation()).toBe("-135deg"); // pointing up
  });

  it("never truncates or shrinks the selected date text", () => {
    const root = render({
      selectionType: "range",
      calendarSystem: "EC",
      locale: "am",
      selectedRange: { startDate: new Date(2026, 8, 5), endDate: new Date(2027, 0, 3) },
    });
    for (const id of ["p-selection-primary", "p-selection-secondary"]) {
      const text = root.find((n: any) => n.type === "Text" && n.props.testID === id);
      expect(text.props.numberOfLines).toBeUndefined();
      expect(text.props.adjustsFontSizeToFit).toBeUndefined();
    }
    // Nehase 30, 2018 -> Tahsas 25, 2019 spans two Ethiopian years: full text, both ends
    expect(textOf(root, "p-selection-primary")).toBe("ነሐ 30, 2018 – ታኅ 25, 2019");
  });

  it("shows just the start date while the range end is not chosen", () => {
    const root = render({
      selectionType: "range",
      locale: "am",
      selectedRange: { startDate: new Date(2026, 11, 18), endDate: null },
    });
    expect(textOf(root, "p-selection-primary")).toBe("Dec 18, 2026");
    expect(textOf(root, "p-selection-secondary")).toBe("ታኅ 9, 2019");
  });

  it("labels the calendar switch with full calendar names", () => {
    const label = (root: any, system: string) =>
      root
        .find((n: any) => n.type === "Pressable" && n.props.testID === `p-calendar-${system}`)
        .findAll((n: any) => n.type === "Text")[0].props.children;
    const en = render();
    expect(label(en, "gregorian")).toBe("Gregorian");
    expect(label(en, "ethiopian")).toBe("Ethiopian");
    const am = render({ locale: "am" });
    expect(label(am, "gregorian")).toBe("ግሪጎሪያን");
    expect(label(am, "ethiopian")).toBe("ኢትዮጵያዊ");
  });

  it("centers the month and year between the previous and next arrows", () => {
    const root = render();
    const title = root.find(
      (n: any) => n.type === "Pressable" && n.props.testID === "p-toggle-selector",
    );
    const row = title.parent.parent; // Pressable component -> host -> header row
    const order = row.children.map((c: any) => c.props?.testID).filter(Boolean);
    expect(order).toEqual(["p-prev-month", "p-toggle-selector", "p-next-month"]);
  });

  it("uses double arrows for month navigation", () => {
    const root = render();
    const glyph = (id: string) =>
      root
        .find((n: any) => n.type === "Pressable" && n.props.testID === id)
        .findAll((n: any) => n.type === "Text")[0].props.children;
    expect(glyph("p-prev-month")).toBe("«");
    expect(glyph("p-next-month")).toBe("»");
    const color = (id: string) =>
      root
        .find((n: any) => n.type === "Pressable" && n.props.testID === id)
        .findAll((n: any) => n.type === "Text")[0]
        .props.style.flat()
        .find((st: any) => st?.color).color;
    expect(color("p-prev-month")).toBe("#01848a"); // default primaryColor
    expect(color("p-next-month")).toBe("#01848a");
  });
});
