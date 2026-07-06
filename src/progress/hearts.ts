import type { ProgressOptions } from "../types";
import { custom } from "./custom";

export function hearts(options: ProgressOptions): string {
  return custom({
    completedEmoji: "💖",
    remainingEmoji: "🖤",
    ...options
  });
}