import { describe, it, expect } from "vitest";
import { progress } from "../src";

describe("progress()", () => {
    it("should return 0% progress", () => {
        expect(progress(0)).toBe("⬜⬜⬜⬜⬜⬜⬜⬜⬜⬜ 0%");
    });

    it("should return 50% progress", () => {
        expect(progress(50)).toBe("🟩🟩🟩🟩🟩⬜⬜⬜⬜⬜ 50%");
    });

    it("should return 100% progress", () => {
        expect(progress(100)).toBe("🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 100%");
    });

    it("should clamp values below 0", () => {
        expect(progress(-10)).toBe("⬜⬜⬜⬜⬜⬜⬜⬜⬜⬜ 0%");
    });

    it("should clamp values above 100", () => {
        expect(progress(150)).toBe("🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 100%");
    });

    it("should support custom size", () => {
        expect(progress(50, { size: 4 })).toBe("🟩🟩⬜⬜ 50%");
    });

    it("should hide percentage", () => {
        expect(progress(50, { showPercentage: false })).toBe(
            "🟩🟩🟩🟩🟩⬜⬜⬜⬜⬜"
        );
    });

    it("should support custom emojis", () => {
        expect(
            progress(50, {
                complete: "🟦",
                incomplete: "⬛",
            })
        ).toBe("🟦🟦🟦🟦🟦⬛⬛⬛⬛⬛ 50%");
    });
});