import type { ProgressOptions } from "../types";
import { DEFAULT_SIZE } from "../constants";
import { normalizePercent } from "../utils/clamp";
import { buildProgressString } from "../utils/formatter";

export function custom(options: ProgressOptions): string {
    const size = options.size ?? DEFAULT_SIZE;
    const percent = normalizePercent(options.percentage);
    const completedCount = Math.round((percent / 100) * size);
    const remainingCount = size - completedCount;

    return buildProgressString(completedCount, remainingCount, options);
}