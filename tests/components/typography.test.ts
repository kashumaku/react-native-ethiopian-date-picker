import { typography } from "../../src/components/typography";
import { styles } from "../../src/components/EthiopianDatePicker/styles";

const size = (s: { fontSize?: number }) => s.fontSize ?? 0;
const weight = (s: { fontWeight?: string }) => Number(s.fontWeight ?? 400);

describe("type scale", () => {
  it("steps down in size from title to micro", () => {
    const order = [
      "title",
      "headline",
      "subtitle",
      "body",
      "secondary",
      "caption",
      "overline",
      "micro",
    ] as const;
    const sizes = order.map((r) => size(typography[r]));
    expect([...sizes].sort((a, b) => b - a)).toEqual(sizes);
    expect(new Set(sizes).size).toBe(sizes.length);
  });

  it("uses bold only for emphasis roles", () => {
    const bold = Object.entries(typography)
      .filter(([, s]) => weight(s) >= 700)
      .map(([r]) => r)
      .sort();
    expect(bold).toEqual(["bodyStrong", "display", "headline", "title"]);
  });

  it("keeps the date picker's visual hierarchy", () => {
    // selected date > month title > day numbers > converted date > weekday names
    expect(size(styles.selectionPrimary)).toBeGreaterThan(size(styles.headerTitle));
    expect(size(styles.headerTitle)).toBeGreaterThan(size(styles.dayText));
    expect(size(styles.dayText)).toBeGreaterThan(size(styles.selectionSecondary));
    expect(size(styles.selectionSecondary)).toBeGreaterThan(size(styles.weekdayText));
    expect(weight(styles.selectionPrimary)).toBeGreaterThan(weight(styles.headerTitle));
    // dialog actions and Today share one button style
    expect(styles.todayButtonText).toMatchObject(typography.button);
    expect(styles.modalButtonText).toMatchObject(typography.button);
  });
});
