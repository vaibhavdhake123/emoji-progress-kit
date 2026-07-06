import  type {ProgressOptions} from "../types";
import {DEFAULT_SIZE} from "../constants";
import {normalizePercent} from "../utils/clamp";
import {buildProgressString} from "../utils/formatter";

export function rainbow(options: ProgressOptions): string {
    const size = options.size ?? DEFAULT_SIZE;
    const percent = normalizePercent(options.percentage);
    const completedCount = Math.round((percent / 100) * size);

    const rainbowEmojis = ["🔴", "🟠", "🟡", "🟢", "🔵", "🟣"];
    let completedStr = "";
    for (let i = 0; i < completedCount; i++) {
        completedStr += rainbowEmojis[i % rainbowEmojis.length];
    }

    const remainingEmoji = options.remainingEmoji || "⚪";
    const remainingStr = remainingEmoji.repeat(size - completedCount);

    const displayPercent = options.customFormatter
        ? options.customFormatter(percent)
        : `${options.rounded !== false ? Math.round(percent) : percent}%`;

    const parts: string[] = [];
    if (options.prefix) parts.push(options.prefix);
    parts.push(options.reverse ? remainingStr + completedStr : completedStr + remainingStr);
    if (options.showPercentage) parts.push(displayPercent);
    if (options.suffix) parts.push(options.suffix);

    return parts.join(" ");
}
