import type { PickerMode, PickerPresentation } from "../types";

/**
 * Maps a picker `mode` (including the deprecated "modal"/"sheet" names) to its presentation.
 * "modal" → "dialog", "sheet" → "bottomSheet"; anything else falls back to "inline".
 */
export function normalizePresentation(mode: PickerMode | undefined): PickerPresentation {
  switch (mode) {
    case "dialog":
    case "modal":
      return "dialog";
    case "bottomSheet":
    case "sheet":
      return "bottomSheet";
    default:
      return "inline";
  }
}
