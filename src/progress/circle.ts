import type { ProgressOptions } from "../types";
import { normalizePercent } from "../utils/clamp";

export function circle(options: ProgressOptions): string {
  const percent = normalizePercent(options.percentage);
  const circles = ["🌑", "🌒", "🌓", "🌔", "🌕"];
  const index = Math.min(Math.floor((percent / 100) * circles.length), circles.length - 1);
  const bar = circles[index];

  const displayPercent = options.customFormatter 
    ? options.customFormatter(percent) 
    : `${options.rounded !== false ? Math.round(percent) : percent}%`;

  const parts: string[] = [];
  if (options.prefix) parts.push(options.prefix);
  parts.push(bar);
  if (options.showPercentage) parts.push(displayPercent);
  if (options.suffix) parts.push(options.suffix);

  return parts.join(" ");
}