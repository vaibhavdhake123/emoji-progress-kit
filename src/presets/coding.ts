import type { ProgressOptions, PresetOptions } from "../types";
import { custom } from "../progress/custom";

export function coding(options: PresetOptions): string {
  return custom({ ...options, completedEmoji: "💻", remainingEmoji: "📁" });
}