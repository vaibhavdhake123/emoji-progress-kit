import type { ProgressOptions } from "./types";

export function progress(
    percent: number,
    options: ProgressOptions = {}
): string {
    if (percent < 0) percent = 0;
    if (percent > 100) percent = 100;

    const size = options.size ?? 10;
    const complete = options.complete ?? "🟩";
    const incomplete = options.incomplete ?? "⬜";
    const showPercentage = options.showPercentage ?? true;

    const filled = Math.round((percent / 100) * size);
    const empty = size - filled;

    const bar =
        complete.repeat(filled) +
        incomplete.repeat(empty);

    return showPercentage
        ? `${bar} ${percent}%`
        : bar;
}