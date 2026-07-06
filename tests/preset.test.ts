import { describe, test, expect } from "vitest";
import { gaming } from "../src/presets/gaming";

describe("Preset System Suite", () => {
  test("applies gaming profile options seamlessly", () => {
    const res = gaming({ percentage: 100, size: 2, showPercentage: false });
    expect(res).toBe("🎮🎮");
  });
});