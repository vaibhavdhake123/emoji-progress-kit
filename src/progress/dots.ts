import  type {ProgressOptions} from "../types";
import {custom} from "./custom";

export function dots(options: ProgressOptions): string {
    return custom({
        completedEmoji: "🔴",
        remainingEmoji: "⚪",
        ...options,
    });
}
