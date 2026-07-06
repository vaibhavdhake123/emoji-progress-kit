import type { AnimationOptions } from "../types";

export function blink(): AnimationOptions {
  return {
    frames: ["👁️", "😑", "👁️", "😑"],
    interval: 250
  };
}