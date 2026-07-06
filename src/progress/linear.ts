import  type { ProgressOptions } from "../types";
import { custom } from "./custom";

export function linear(options: ProgressOptions): string {
  return custom({
    completedEmoji: "📘",
    remainingEmoji: "📙",
    ...options
  });
}