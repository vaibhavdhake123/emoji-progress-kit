import type { AnimationOptions } from "../types";

export function wave(): AnimationOptions {
  return {
    frames: ["🌊", "💨", "🌊", "💨"],
    interval: 150
  };
}