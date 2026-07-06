import type { AnimationOptions } from "../types";

export function pulse(): AnimationOptions {
  return {
    frames: ["💓", "💔", "❤️", "💔"],
    interval: 200
  };
}