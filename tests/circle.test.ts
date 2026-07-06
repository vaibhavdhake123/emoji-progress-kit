import { describe, test, expect } from "vitest";
import { circle } from "../src/progress/circle";

describe("Circle Progress Indicators", () => {
  test("processes phases correctly", () => {
    expect(circle({ percentage: 0 })).toBe("🌑");
    expect(circle({ percentage: 100 })).toBe("🌕");
  });
});