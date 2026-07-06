import type{ProgressOptions} from "../types";
import {custom} from "./custom";

export function loading(options: ProgressOptions): string {
    return custom({
        completedEmoji: "⏳",
        remainingEmoji: "⌛",
        ...options,
    });
}
