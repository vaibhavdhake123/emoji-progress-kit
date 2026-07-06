import type { ProgressOptions } from "../types";
import { normalizePercent } from "../utils/clamp";

export function battery(options: ProgressOptions): string {
  const percent = normalizePercent(options.percentage);
  let icon = "🪫";
  if (percent >= 90) icon = "🔋";
  else if (percent >= 50) icon = "🪫"; 

  const displayPercent = options.customFormatter 
    ? options.customFormatter(percent) 
    : `${options.rounded !== false ? Math.round(percent) : percent}%`;

  const parts: string[] = [];
  if (options.prefix) parts.push(options.prefix);
  parts.push(icon);
  if (options.showPercentage) parts.push(displayPercent);
  if (options.suffix) parts.push(options.suffix);

  return parts.join(" ");
}