import { describe, test, expect } from "vitest";
import { battery } from "../src/progress/battery";

describe("Battery Module", () => {
  test("renders context matching state thresholds", () => {
    expect(battery({ percentage: 95 })).toBe("🔋");
    expect(battery({ percentage: 20 })).toBe("🪫");
  });
});