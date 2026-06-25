import type { AuthResponse } from "../types";

const MOCK_USERS: Record<string, { password: string; name: string }> = {
    "test@gmail.com": { password: "password123", name: "Test User" },
    "dev@gmail.com": { password: "devpass", name: "Dev Account" },
};

export async function mockLogin(email: string, password: string): Promise<AuthResponse> {
    await new Promise((r) => setTimeout(r, 800));
    const record = MOCK_USERS[email];
    if (!record) throw new Error("No account found with that email");
    if (record.password !== password) throw new Error("Incorrect password");
    return {
        user: { id: crypto.randomUUID(), email, name: record.name },
        token: `eyJhbGciOi.${btoa(JSON.stringify({ sub: email, exp: Date.now() + 3600000 }))}.mock`,
    };
}