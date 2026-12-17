import React from "react";
import ReactTestRenderer, { act } from "react-test-renderer";
import { EthiopianTimePicker } from "../../src/components/EthiopianTimePicker";
import type { EthiopianTimePickerRef } from "../../src/types";

describe("EthiopianTimePicker Component", () => {
  it("should render inline time picker with given value", () => {
    let tree: any;
    act(() => {
      tree = ReactTestRenderer.create(
        <EthiopianTimePicker
          pickerStyle="grid"
          value={{ hours: 14, minutes: 30 }}
          testID="eth-time"
        />,
      );
    });

    const root = tree.root;
    const hoursSegment = root.findByProps({ testID: "eth-time-hours-segment" });
    const minutesSegment = root.findByProps({ testID: "eth-time-minutes-segment" });

    expect(hoursSegment).toBeTruthy();
    expect(minutesSegment).toBeTruthy();

    // 14:30 in 12-hour is 02:30 PM
    expect(hoursSegment.props.children.props.children).toBe("02");
    expect(minutesSegment.props.children.props.children).toBe("30");
  });

  it("should show only the active unit's grid and switch via the display segments", () => {
    let tree: any;
    act(() => {
      tree = ReactTestRenderer.create(
        <EthiopianTimePicker
          pickerStyle="grid"
          value={{ hours: 14, minutes: 30 }}
          testID="eth-time"
        />,
      );
    });
    const root = tree.root;
    const chips = (kind: "hour" | "minute") =>
      root.findAll(
        (n: any) =>
          typeof n.type === "string" && new RegExp(`^eth-time-${kind}-\\d+$`).test(n.props.testID),
      );
    const segmentSelected = (id: string) =>
      root.findByProps({ testID: id }).props.accessibilityState.selected;

    // Hours first; minutes hidden
    expect(chips("hour")).toHaveLength(12);
    expect(chips("minute")).toHaveLength(0);
    expect(segmentSelected("eth-time-hours-segment")).toBe(true);
    const hour2 = root.findByProps({ testID: "eth-time-hour-2" });
    expect(hour2.props.accessibilityLabel).toBe("02 hours");
    expect(hour2.props.accessibilityState.selected).toBe(true);

    // Tapping the minutes segment swaps the grid
    act(() => {
      root.findByProps({ testID: "eth-time-minutes-segment" }).props.onPress();
    });
    expect(chips("hour")).toHaveLength(0);
    expect(chips("minute")).toHaveLength(12);
    expect(segmentSelected("eth-time-minutes-segment")).toBe(true);
    const minute30 = root.findByProps({ testID: "eth-time-minute-30" });
    expect(minute30.props.accessibilityLabel).toBe("30 minutes");
    expect(minute30.props.accessibilityState.selected).toBe(true);
    expect(() => root.findByProps({ testID: "eth-time-minute-31" })).toThrow();

    // And back to hours
    act(() => {
      root.findByProps({ testID: "eth-time-hours-segment" }).props.onPress();
    });
    expect(chips("hour")).toHaveLength(12);
    expect(chips("minute")).toHaveLength(0);
  });

  it("should advance to the minute grid after an hour is picked", () => {
    let tree: any;
    act(() => {
      tree = ReactTestRenderer.create(
        <EthiopianTimePicker
          pickerStyle="grid"
          defaultValue={{ hours: 9, minutes: 0 }}
          testID="eth-time"
        />,
      );
    });
    const root = tree.root;
    act(() => {
      root.findByProps({ testID: "eth-time-hour-4" }).props.onPress();
    });
    expect(() => root.findByProps({ testID: "eth-time-hour-4" })).toThrow();
    expect(root.findByProps({ testID: "eth-time-minute-0" })).toBeTruthy();
  });

  it("should render 24-hour time correctly when is24Hour is true", () => {
    let tree: any;
    act(() => {
      tree = ReactTestRenderer.create(
        <EthiopianTimePicker
          pickerStyle="grid"
          value={{ hours: 14, minutes: 30 }}
          is24Hour={true}
          testID="eth-time"
        />,
      );
    });

    const root = tree.root;
    const hoursSegment = root.findByProps({ testID: "eth-time-hours-segment" });
    expect(hoursSegment.props.children.props.children).toBe("14");
  });

  it("should render Ethiopian solar time convention when useEthiopianConvention is true", () => {
    let tree: any;
    act(() => {
      // 8:00 AM Gregorian = 2:00 morning Ethiopian (ጠዋት)
      tree = ReactTestRenderer.create(
        <EthiopianTimePicker
          pickerStyle="grid"
          value={{ hours: 8, minutes: 0 }}
          useEthiopianConvention={true}
          locale="am"
          testID="eth-time"
        />,
      );
    });

    const root = tree.root;
    const hoursSegment = root.findByProps({ testID: "eth-time-hours-segment" });
    expect(hoursSegment.props.children.props.children).toBe("02");

    const morningPeriod = root.findByProps({ testID: "eth-time-period-morning" });
    expect(morningPeriod).toBeTruthy();
  });

  it("should select hours and five-minute values on the dual-ring clock", () => {
    const handleChange = jest.fn();
    let tree: any;
    act(() => {
      tree = ReactTestRenderer.create(
        <EthiopianTimePicker
          pickerStyle="grid"
          defaultValue={{ hours: 9, minutes: 0 }}
          onChange={handleChange}
          testID="eth-time"
        />,
      );
    });

    const root = tree.root;
    const opt4 = root.findByProps({ testID: "eth-time-hour-4" });
    act(() => {
      opt4.props.onPress();
    });

    // Selecting 4 AM -> hours: 4, minutes: 0
    expect(handleChange).toHaveBeenLastCalledWith({ hours: 4, minutes: 0 }, expect.any(Date));

    const opt30 = root.findByProps({ testID: "eth-time-minute-30" });
    act(() => {
      opt30.props.onPress();
    });

    expect(handleChange).toHaveBeenLastCalledWith({ hours: 4, minutes: 30 }, expect.any(Date));

    const opt35 = root.findByProps({ testID: "eth-time-minute-35" });
    act(() => {
      opt35.props.onPress();
    });
    expect(handleChange).toHaveBeenLastCalledWith({ hours: 4, minutes: 35 }, expect.any(Date));
  });

  it("should show AM/PM in a segmented bar and switch periods", () => {
    const handleChange = jest.fn();
    let tree: any;
    act(() => {
      tree = ReactTestRenderer.create(
        <EthiopianTimePicker
          pickerStyle="grid"
          defaultValue={{ hours: 9, minutes: 0 }}
          onChange={handleChange}
          testID="eth-time"
        />,
      );
    });

    const root = tree.root;
    const pmBtn = root.findByProps({ testID: "eth-time-period-PM" });

    act(() => {
      pmBtn.props.onPress();
    });

    expect(handleChange).toHaveBeenLastCalledWith({ hours: 21, minutes: 0 }, expect.any(Date));
  });

  it("should support modal mode with confirm and cancel", () => {
    const handleChange = jest.fn();
    const handleClose = jest.fn();
    let tree: any;
    act(() => {
      tree = ReactTestRenderer.create(
        <EthiopianTimePicker
          pickerStyle="grid"
          mode="dialog"
          visible={true}
          defaultValue={{ hours: 10, minutes: 0 }}
          onChange={handleChange}
          onClose={handleClose}
          testID="eth-time"
        />,
      );
    });

    const root = tree.root;
    const opt11 = root.findByProps({ testID: "eth-time-hour-11" });
    act(() => {
      opt11.props.onPress();
    });

    // In modal mode, onChange is not called until confirm
    expect(handleChange).not.toHaveBeenCalled();

    // Confirm modal
    const confirmBtn = root.findByProps({ testID: "eth-time-confirm-btn" });
    act(() => {
      confirmBtn.props.onPress();
    });

    expect(handleChange).toHaveBeenCalledWith({ hours: 11, minutes: 0 }, expect.any(Date));
    expect(handleClose).toHaveBeenCalled();
  });

  it("should support sheet mode with confirm", () => {
    const handleChange = jest.fn();
    let tree: any;
    act(() => {
      tree = ReactTestRenderer.create(
        <EthiopianTimePicker
          pickerStyle="grid"
          mode="bottomSheet"
          visible={true}
          defaultValue={{ hours: 8, minutes: 15 }}
          onChange={handleChange}
          testID="eth-time"
        />,
      );
    });

    const root = tree.root;
    const confirmBtn = root.findByProps({ testID: "eth-time-confirm-btn" });
    act(() => {
      confirmBtn.props.onPress();
    });

    expect(handleChange).toHaveBeenCalledWith({ hours: 8, minutes: 15 }, expect.any(Date));
  });

  it("should support imperative ref methods", () => {
    const ref = React.createRef<EthiopianTimePickerRef>();
    let tree: any;
    act(() => {
      tree = ReactTestRenderer.create(
        <EthiopianTimePicker
          pickerStyle="grid"
          ref={ref}
          mode="dialog"
          defaultValue={{ hours: 9, minutes: 0 }}
          testID="eth-time"
        />,
      );
    });

    expect(ref.current).toBeDefined();
    expect(typeof ref.current?.open).toBe("function");
    expect(typeof ref.current?.close).toBe("function");
    expect(typeof ref.current?.setTime).toBe("function");

    act(() => {
      ref.current?.setTime?.({ hours: 15, minutes: 45 });
    });

    act(() => {
      ref.current?.open?.();
    });
  });

  it("should keep the Ethiopian afternoon period when tapping an afternoon hour", () => {
    const handleChange = jest.fn();
    let tree: any;
    act(() => {
      tree = ReactTestRenderer.create(
        <EthiopianTimePicker
          pickerStyle="grid"
          defaultValue={{ hours: 14, minutes: 0 }} // 8 ሰዓት ከሰዓት
          useEthiopianConvention
          onChange={handleChange}
          testID="eth-time"
        />,
      );
    });
    const root = tree.root;
    act(() => {
      root.findByProps({ testID: "eth-time-hour-9" }).props.onPress();
    });
    // 9 ሰዓት ከሰዓት = 15:00, not 21:00
    expect(handleChange).toHaveBeenLastCalledWith({ hours: 15, minutes: 0 }, expect.any(Date));
    expect(
      root.findByProps({ testID: "eth-time-period-afternoon" }).props.accessibilityState.selected,
    ).toBe(true);
  });

  it("should offer all 24 hours in 24-hour mode and hide the period bar", () => {
    const handleChange = jest.fn();
    let tree: any;
    act(() => {
      tree = ReactTestRenderer.create(
        <EthiopianTimePicker
          pickerStyle="grid"
          is24Hour
          defaultValue={{ hours: 9, minutes: 0 }}
          onChange={handleChange}
          testID="eth-time"
        />,
      );
    });
    const root = tree.root;
    expect(() => root.findByProps({ testID: "eth-time-period-AM" })).toThrow();
    expect(root.findByProps({ testID: "eth-time-hour-0" })).toBeTruthy();
    act(() => {
      root.findByProps({ testID: "eth-time-hour-17" }).props.onPress();
    });
    expect(handleChange).toHaveBeenLastCalledWith({ hours: 17, minutes: 0 }, expect.any(Date));
  });

  it("should show five-minute chips plus ±1 buttons when minuteInterval is 1", () => {
    const handleChange = jest.fn();
    let tree: any;
    act(() => {
      tree = ReactTestRenderer.create(
        <EthiopianTimePicker
          pickerStyle="grid"
          minuteInterval={1}
          defaultValue={{ hours: 9, minutes: 30 }}
          onChange={handleChange}
          testID="eth-time"
        />,
      );
    });
    const root = tree.root;
    act(() => {
      root.findByProps({ testID: "eth-time-minutes-segment" }).props.onPress();
    });
    act(() => {
      root.findByProps({ testID: "eth-time-minute-plus" }).props.onPress();
    });
    expect(handleChange).toHaveBeenLastCalledWith({ hours: 9, minutes: 31 }, expect.any(Date));
    act(() => {
      root.findByProps({ testID: "eth-time-minute-minus" }).props.onPress();
    });
    expect(handleChange).toHaveBeenLastCalledWith({ hours: 9, minutes: 30 }, expect.any(Date));
  });

  it("should move to the Ethiopian period that contains the tapped hour", () => {
    const handleChange = jest.fn();
    let tree: any;
    act(() => {
      tree = ReactTestRenderer.create(
        <EthiopianTimePicker
          pickerStyle="grid"
          useEthiopianConvention
          defaultValue={{ hours: 9, minutes: 0 }} // 3 ሰዓት ጠዋት
          onChange={handleChange}
          testID="eth-time"
        />,
      );
    });
    const root = tree.root;
    // 7 ሰዓት only occurs in the afternoon during daytime -> 13:00
    act(() => {
      root.findByProps({ testID: "eth-time-hour-7" }).props.onPress();
    });
    expect(handleChange).toHaveBeenLastCalledWith({ hours: 13, minutes: 0 }, expect.any(Date));
    // 2 ሰዓት in daytime -> morning, 08:00
    act(() => {
      root.findByProps({ testID: "eth-time-hours-segment" }).props.onPress();
    });
    act(() => {
      root.findByProps({ testID: "eth-time-hour-2" }).props.onPress();
    });
    expect(handleChange).toHaveBeenLastCalledWith({ hours: 8, minutes: 0 }, expect.any(Date));
  });

  it('should render the slider layout for the retired "clock" pickerStyle', () => {
    let tree: any;
    act(() => {
      tree = ReactTestRenderer.create(
        <EthiopianTimePicker
          pickerStyle="clock"
          value={{ hours: 9, minutes: 0 }}
          testID="eth-time"
        />,
      );
    });
    expect(tree.root.findByProps({ testID: "eth-time-hour-slider" })).toBeTruthy();
  });

  describe("slider layout (default)", () => {
    // The touch/accessibility handlers live on the native view, not the TimeSlider component.
    const host = (root: any, id: string) =>
      root.find((n: any) => typeof n.type === "string" && n.props.testID === id);
    const render = (props: Record<string, unknown> = {}) => {
      const handleChange = jest.fn();
      let tree: any;
      act(() => {
        tree = ReactTestRenderer.create(
          <EthiopianTimePicker
            defaultValue={{ hours: 9, minutes: 0 }}
            onChange={handleChange}
            testID="eth-time"
            {...props}
          />,
        );
      });
      return { root: tree.root, handleChange };
    };
    // Lay the track out at 240px; touches/drags are given as x offsets from its left edge (page x 100).
    const layoutTrack = (root: any, id: string) => {
      act(() => {
        host(root, id).props.onLayout({
          nativeEvent: { layout: { width: 240, height: 44, x: 0, y: 0 } },
        });
      });
      return () => host(root, id);
    };
    const touch = (track: () => any, x: number) =>
      act(() => {
        track().props.onResponderGrant({ nativeEvent: { pageX: 100 + x, locationX: x } });
      });
    const drag = (track: () => any, x: number) =>
      act(() => {
        track().props.onResponderMove({ nativeEvent: { pageX: 100 + x, locationX: 0 } });
      });
    const showMinutes = (root: any) =>
      act(() => {
        root.findByProps({ testID: "eth-time-minutes-segment" }).props.onPress();
      });

    it("shows one slider at a time, starting with hours", () => {
      const { root } = render();
      expect(root.findByProps({ testID: "eth-time-hour-slider" })).toBeTruthy();
      expect(() => root.findByProps({ testID: "eth-time-minute-slider" })).toThrow();
      showMinutes(root);
      expect(root.findByProps({ testID: "eth-time-minute-slider" })).toBeTruthy();
      expect(() => root.findByProps({ testID: "eth-time-hour-slider" })).toThrow();
    });

    it("selects any minute, not just multiples of five", () => {
      const { root, handleChange } = render();
      showMinutes(root);
      const track = layoutTrack(root, "eth-time-minute-slider");
      touch(track, (240 * 37) / 59); // -> 37
      expect(handleChange).toHaveBeenLastCalledWith({ hours: 9, minutes: 37 }, expect.any(Date));
      drag(track, 240);
      expect(handleChange).toHaveBeenLastCalledWith({ hours: 9, minutes: 59 }, expect.any(Date));
      drag(track, -50); // past the left edge clamps to 0
      expect(handleChange).toHaveBeenLastCalledWith({ hours: 9, minutes: 0 }, expect.any(Date));
    });

    it("does not fire onChange again while dragging within the same value", () => {
      const { root, handleChange } = render();
      const track = layoutTrack(root, "eth-time-hour-slider");
      touch(track, 0);
      const calls = handleChange.mock.calls.length;
      drag(track, 2);
      drag(track, 4);
      expect(handleChange.mock.calls.length).toBe(calls);
    });

    it("orders hours 12, 1 … 11 so dragging right moves later within AM/PM", () => {
      const { root, handleChange } = render({ defaultValue: { hours: 14, minutes: 10 } });
      const track = layoutTrack(root, "eth-time-hour-slider");
      touch(track, 0); // 12 PM
      expect(handleChange).toHaveBeenLastCalledWith({ hours: 12, minutes: 10 }, expect.any(Date));
      drag(track, 240); // 11 PM
      expect(handleChange).toHaveBeenLastCalledWith({ hours: 23, minutes: 10 }, expect.any(Date));
    });

    it("walks the Ethiopian daytime 06:00 → 17:00 along the hour slider", () => {
      const { root, handleChange } = render({ useEthiopianConvention: true });
      const track = layoutTrack(root, "eth-time-hour-slider");
      touch(track, 0); // 12 ሰዓት ጠዋት
      expect(handleChange).toHaveBeenLastCalledWith({ hours: 6, minutes: 0 }, expect.any(Date));
      drag(track, 240); // 11 ሰዓት ከሰዓት
      expect(handleChange).toHaveBeenLastCalledWith({ hours: 17, minutes: 0 }, expect.any(Date));
    });

    it("covers 00–23 in 24-hour mode", () => {
      const { root, handleChange } = render({ is24Hour: true });
      const track = layoutTrack(root, "eth-time-hour-slider");
      touch(track, 240);
      expect(handleChange).toHaveBeenLastCalledWith({ hours: 23, minutes: 0 }, expect.any(Date));
      drag(track, 0);
      expect(handleChange).toHaveBeenLastCalledWith({ hours: 0, minutes: 0 }, expect.any(Date));
    });

    it("steps by one with the −/+ buttons and stops at the ends", () => {
      const { root, handleChange } = render({ defaultValue: { hours: 9, minutes: 58 } });
      showMinutes(root);
      act(() => {
        root.findByProps({ testID: "eth-time-minute-plus" }).props.onPress();
      });
      expect(handleChange).toHaveBeenLastCalledWith({ hours: 9, minutes: 59 }, expect.any(Date));
      expect(root.findByProps({ testID: "eth-time-minute-plus" }).props.disabled).toBe(true);
      act(() => {
        root.findByProps({ testID: "eth-time-minute-minus" }).props.onPress();
      });
      expect(handleChange).toHaveBeenLastCalledWith({ hours: 9, minutes: 58 }, expect.any(Date));
    });

    it("supports screen-reader increment/decrement", () => {
      const { root, handleChange } = render();
      const slider = host(root, "eth-time-hour-slider");
      expect(slider.props.accessibilityRole).toBe("adjustable");
      expect(slider.props.accessibilityValue).toMatchObject({ now: 9, text: "9" });
      act(() => {
        slider.props.onAccessibilityAction({ nativeEvent: { actionName: "increment" } });
      });
      expect(handleChange).toHaveBeenLastCalledWith({ hours: 10, minutes: 0 }, expect.any(Date));
    });

    it("respects minuteInterval when given", () => {
      const { root, handleChange } = render({ minuteInterval: 15 });
      showMinutes(root);
      const track = layoutTrack(root, "eth-time-minute-slider");
      touch(track, 100); // 45 * 100/240 = 18.75 -> 15
      expect(handleChange).toHaveBeenLastCalledWith({ hours: 9, minutes: 15 }, expect.any(Date));
    });

    it("ignores touches when disabled", () => {
      const { root } = render({ disabled: true });
      const track = host(root, "eth-time-hour-slider");
      expect(track.props.onStartShouldSetResponder()).toBe(false);
    });
  });
});
