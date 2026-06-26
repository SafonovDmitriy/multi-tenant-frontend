import { describe, it, expect } from "vitest";
import { formatCurrency } from "../formatCurrency";

describe("formatCurrency", () => {
    it("formats USD in en locale", () => {
        const result = formatCurrency(10.5, "USD", "en");
        expect(result).toContain("10");
    });

    it("returns a string for invalid locale", () => {
        const result = formatCurrency(10.5, "USD", "invalid");
        expect(typeof result).toBe("string");
        expect(result.length).toBeGreaterThan(0);
    });
});