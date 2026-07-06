import { describe, test, expect } from "vitest";
import { linear } from "../src/progress/linear";

describe("Linear Progress Bar", () => {
  test("handles 0% compilation", () => {
    const res = linear({ percentage: 0, size: 4, showPercentage: false });
    expect(res).toBe("📙📙📙📙");
  });

  test("handles 50% compilation", () => {
    const res = linear({ percentage: 50, size: 4, showPercentage: false });
    expect(res).toBe("📘📘📙📙");
  });

  test("handles 100% compilation", () => {
    const res = linear({ percentage: 100, size: 4, showPercentage: false });
    expect(res).toBe("📘📘📘📘");
  });

  test("clamps negative values", () => {
    const res = linear({ percentage: -50, size: 4, showPercentage: false });
    expect(res).toBe("📙📙📙📙");
  });

  test("clamps over-extended values", () => {
    const res = linear({ percentage: 150, size: 4, showPercentage: false });
    expect(res).toBe("📘📘📘📘");
  });
});