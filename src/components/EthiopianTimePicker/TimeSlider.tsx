import React, { useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  type GestureResponderEvent,
  type LayoutChangeEvent,
} from "react-native";
import type { ResolvedTheme } from "../EthiopianDatePicker/styles";
import { typography } from "../typography";

export interface TimeSliderProps {
  /** Current value (min..max). */
  value: number;
  min: number;
  max: number;
  /** Snap step (default 1). */
  step?: number;
  onChange: (value: number) => void;
  /** Values that get a label under the track. */
  ticks?: number[];
  /** Formats a value for tick labels and screen readers. */
  formatValue?: (value: number) => string;
  accessibilityLabel: string;
  theme: ResolvedTheme;
  disabled?: boolean;
  testID?: string;
}

const THUMB_SIZE = 28;

/**
 * Dependency-free horizontal slider built on the responder system.
 * Touching anywhere on the track jumps to that value; dragging updates continuously.
 * Screen readers can adjust it with increment/decrement actions.
 */
export const TimeSlider: React.FC<TimeSliderProps> = ({
  value,
  min,
  max,
  step = 1,
  onChange,
  ticks = [],
  formatValue = String,
  accessibilityLabel,
  theme,
  disabled = false,
  testID,
}) => {
  const [width, setWidth] = useState(0);
  // Page X of the track's left edge, captured on touch start so moves don't depend on which
  // element reports locationX.
  const trackLeftRef = useRef(0);
  const lastEmittedRef = useRef(value);
  lastEmittedRef.current = value;

  const range = Math.max(max - min, 1);
  const clamp = (v: number) => Math.min(max, Math.max(min, v));
  const snap = (v: number) => clamp(min + Math.round((v - min) / step) * step);
  const ratio = (clamp(value) - min) / range;

  const emit = (next: number) => {
    const snapped = snap(next);
    if (snapped !== lastEmittedRef.current) {
      lastEmittedRef.current = snapped;
      onChange(snapped);
    }
  };

  const valueAtPageX = (pageX: number) => {
    if (width <= 0) return value;
    const x = Math.min(width, Math.max(0, pageX - trackLeftRef.current));
    return min + (x / width) * range;
  };

  const onGrant = (e: GestureResponderEvent) => {
    const { pageX, locationX } = e.nativeEvent;
    trackLeftRef.current = pageX - locationX;
    emit(valueAtPageX(pageX));
  };

  const onMove = (e: GestureResponderEvent) => {
    emit(valueAtPageX(e.nativeEvent.pageX));
  };

  const onLayout = (e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width);

  return (
    <View>
      <View
        testID={testID}
        onLayout={onLayout}
        accessible
        accessibilityRole="adjustable"
        accessibilityLabel={accessibilityLabel}
        accessibilityState={{ disabled }}
        accessibilityValue={{ min, max, now: value, text: formatValue(value) }}
        accessibilityActions={[{ name: "increment" }, { name: "decrement" }]}
        onAccessibilityAction={(e) => {
          if (disabled) return;
          if (e.nativeEvent.actionName === "increment") emit(value + step);
          if (e.nativeEvent.actionName === "decrement") emit(value - step);
        }}
        onStartShouldSetResponder={() => !disabled}
        onMoveShouldSetResponder={() => !disabled}
        // Keep the gesture while dragging, even inside a ScrollView or sheet.
        onResponderTerminationRequest={() => false}
        onResponderGrant={onGrant}
        onResponderMove={onMove}
        style={[styles.touchArea, disabled && styles.disabled]}
      >
        <View pointerEvents="none" style={[styles.track, { backgroundColor: theme.surfaceColor }]}>
          <View
            style={[styles.fill, { width: `${ratio * 100}%`, backgroundColor: theme.primaryColor }]}
          />
        </View>
        <View
          pointerEvents="none"
          testID={testID ? `${testID}-thumb` : undefined}
          style={[
            styles.thumb,
            {
              left: ratio * width - THUMB_SIZE / 2,
              borderColor: theme.primaryColor,
              backgroundColor: theme.backgroundColor,
              opacity: width > 0 ? 1 : 0,
            },
          ]}
        />
      </View>
      {ticks.length > 0 && (
        <View style={styles.ticks} pointerEvents="none">
          {ticks.map((tick) => (
            <Text
              key={tick}
              style={[
                styles.tickLabel,
                {
                  left: ((tick - min) / range) * width - 20,
                  color: tick === value ? theme.primaryColor : theme.mutedTextColor,
                  opacity: width > 0 ? 1 : 0,
                },
              ]}
            >
              {formatValue(tick)}
            </Text>
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  touchArea: {
    height: 44,
    justifyContent: "center",
  },
  disabled: {
    opacity: 0.5,
  },
  track: {
    height: 6,
    borderRadius: 3,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: 3,
  },
  thumb: {
    position: "absolute",
    top: (44 - THUMB_SIZE) / 2,
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    borderRadius: THUMB_SIZE / 2,
    borderWidth: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 2,
  },
  ticks: {
    height: 18,
    marginTop: 2,
  },
  tickLabel: {
    ...typography.caption,
    position: "absolute",
    width: 40,
    textAlign: "center",
    fontVariant: ["tabular-nums"],
  },
});
