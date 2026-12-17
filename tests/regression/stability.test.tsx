import React from "react";
import ReactTestRenderer, { act } from "react-test-renderer";
import { EthiopianDatePicker } from "../../src/components/EthiopianDatePicker";
import { EthiopianTimePicker } from "../../src/components/EthiopianTimePicker";
import type { EthiopianDateRange } from "../../src/types";

const headerLabel = (root: any) =>
  root.findByProps({ testID: "eth-picker-toggle-selector" }).props.accessibilityLabel as string;

describe("parent re-renders and controlled props", () => {
  it("does not snap the displayed month back when the parent re-renders with an equal value", () => {
    const ts = new Date(2026, 8, 25).getTime(); // 15 Meskerem 2019
    let tree: any;
    // Parent creates a new Date instance on every render (common pattern).
    const render = () => (
      <EthiopianDatePicker calendarSystem="EC" value={new Date(ts)} testID="eth-picker" />
    );
    act(() => {
      tree = ReactTestRenderer.create(render());
    });
    const root = tree.root;
    act(() => {
      root.findByProps({ testID: "eth-picker-next-month" }).props.onPress();
    });
    expect(headerLabel(root)).toMatch(/Tikimt 2019/);

    act(() => {
      tree.update(render());
    });
    expect(headerLabel(root)).toMatch(/Tikimt 2019/);
  });

  it("keeps the view on the end month after picking a range end in controlled inline mode", () => {
    const Parent = () => {
      const [range, setRange] = React.useState<EthiopianDateRange>({
        startDate: new Date(2026, 8, 25), // 15 Meskerem 2019
        endDate: null,
      });
      return (
        <EthiopianDatePicker
          calendarSystem="EC"
          selectionType="range"
          selectedRange={{ startDate: range.startDate, endDate: range.endDate }}
          onRangeChange={setRange}
          testID="eth-picker"
        />
      );
    };
    let tree: any;
    act(() => {
      tree = ReactTestRenderer.create(<Parent />);
    });
    const root = tree.root;
    act(() => {
      root.findByProps({ testID: "eth-picker-next-month" }).props.onPress();
    });
    expect(headerLabel(root)).toMatch(/Tikimt 2019/);
    act(() => {
      root.findByProps({ testID: "eth-picker-day-5" }).props.onPress();
    });
    expect(headerLabel(root)).toMatch(/Tikimt 2019/);
  });

  it("does not crash when given an invalid Date", () => {
    expect(() => {
      act(() => {
        ReactTestRenderer.create(
          <EthiopianDatePicker calendarSystem="EC" value={new Date("nope")} testID="eth-picker" />,
        );
      });
    }).not.toThrow();
  });

  it("keeps an unconfirmed time draft when the parent re-renders with an equal value object", () => {
    const render = () => (
      <EthiopianTimePicker
        pickerStyle="grid"
        mode="dialog"
        visible
        value={{ hours: 9, minutes: 30 }}
        testID="eth-time"
      />
    );
    let tree: any;
    act(() => {
      tree = ReactTestRenderer.create(render());
    });
    const root = tree.root;
    act(() => {
      root.findByProps({ testID: "eth-time-minutes-segment" }).props.onPress();
    });
    act(() => {
      root.findByProps({ testID: "eth-time-minute-45" }).props.onPress();
    });
    const minutes = () =>
      root.findByProps({ testID: "eth-time-minutes-segment" }).props.children.props.children;
    expect(minutes()).toBe("45");
    act(() => {
      tree.update(render());
    });
    expect(minutes()).toBe("45");
  });

  it("does not crash with an invalid minuteInterval", () => {
    expect(() => {
      act(() => {
        ReactTestRenderer.create(
          <EthiopianTimePicker
            pickerStyle="grid"
            {...({ minuteInterval: 0 } as any)}
            testID="eth-time"
          />,
        );
      });
    }).not.toThrow();
  });
});
