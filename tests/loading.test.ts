import { describe, test, expect } from "vitest";
import { loading } from "../src/progress/loading";

describe("Loading Engine State Metrics", () => {
  test("generates expected output layout", () => {
    const res = loading({ percentage: 50, size: 2, showPercentage: false });
    expect(res).toBe("⏳⌛");
  });
});