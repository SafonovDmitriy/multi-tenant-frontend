import { describe, it, expect } from "vitest";
import { mockLogin } from "../mocks/identityMock";

describe("mockLogin", () => {
    it("returns user on valid credentials", async () => {
        const result = await mockLogin("test@gmail.com", "password123");
        expect(result.user.email).toBe("test@gmail.com");
        expect(result.token).toBeDefined();
    });

    it("throws on invalid email", async () => {
        await expect(mockLogin("wrong@gmail.com", "password123")).rejects.toThrow("No account found");
    });

    it("throws on wrong password", async () => {
        await expect(mockLogin("test@gmail.com", "wrong")).rejects.toThrow("Incorrect password");
    });
});
