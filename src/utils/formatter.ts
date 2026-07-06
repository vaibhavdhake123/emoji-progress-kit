import type {ProgressOptions} from "../types";
import {normalizePercent} from "./clamp";

export function formatPercent(percent: number, rounded = true): string {
    const value = normalizePercent(percent);
    return `${rounded ? Math.round(value) : Number(value.toFixed(1))}%`;
}

export function repeatEmoji(emoji: string, count: number): string {
    return count > 0 ? emoji.repeat(count) : "";
}

export function buildProgressString(completedCount: number, remainingCount: number, options: ProgressOptions): string {
    const comp = options.completedEmoji || "🟩";
    const rem = options.remainingEmoji || "⬛";
    const space = options.spacing ? " " : "";

    let bar = "";
    const compPart = repeatEmoji(comp, completedCount)
    .split(/(?<=\p{Emoji})/u)
    .filter(Boolean)
    .join(space);
    const remPart = repeatEmoji(rem, remainingCount)
    .split(/(?<=\p{Emoji})/u)
    .filter(Boolean)
    .join(space);

    if (options.rtl) {
        bar = options.reverse
            ? compPart + (compPart && remPart ? space : "") + remPart
            : remPart + (remPart && compPart ? space : "") + compPart;
    } else {
        bar = options.reverse
            ? remPart + (remPart && compPart ? space : "") + compPart
            : compPart + (compPart && remPart ? space : "") + remPart;
    }

    const normalized = normalizePercent(options.percentage);
    const displayPercent = options.customFormatter
        ? options.customFormatter(normalized)
        : formatPercent(normalized, options.rounded !== false);

    const parts: string[] = [];
    if (options.prefix) parts.push(options.prefix);
    parts.push(bar);
    if (options.showPercentage) parts.push(displayPercent);
    if (options.suffix) parts.push(options.suffix);

    return parts.join(" ");
}
