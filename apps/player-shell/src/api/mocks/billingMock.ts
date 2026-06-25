import type { BillingInfo, BillingPlan } from "../types";

const MOCK_PLANS: BillingPlan[] = [
    { id: "starter", name: "Starter", price: 12.50, currency: "USD", interval: "monthly", features: ["3 projects", "Email support", "Basic analytics"] },
    { id: "team", name: "Team", price: 39.99, currency: "USD", interval: "monthly", features: ["Unlimited projects", "Priority support", "Advanced analytics"] },
    { id: "business", name: "Business", price: 149, currency: "USD", interval: "monthly", features: ["Everything in Team", "Dedicated account manager", "99.9% SLA"] },
];

const MOCK_INVOICES = [
    { id: "INV-2024-0041", planId: "team", amount: 39.99, currency: "USD", status: "paid" as const, createdAt: "2024-03-12T14:23:00Z" },
    { id: "INV-2024-0038", planId: "team", amount: 39.99, currency: "USD", status: "paid" as const, createdAt: "2024-02-11T09:15:00Z" },
    { id: "INV-2024-0052", planId: "team", amount: 39.99, currency: "USD", status: "pending" as const, createdAt: "2024-04-01T00:00:00Z" },
    { id: "INV-2023-0199", planId: "starter", amount: 12.50, currency: "USD", status: "paid" as const, createdAt: "2023-11-28T16:45:00Z" },
];

export async function mockGetPlans(): Promise<BillingPlan[]> {
    await new Promise((r) => setTimeout(r, 600));
    return MOCK_PLANS;
}

export async function mockGetBillingInfo(): Promise<BillingInfo> {
    const delay = 400 + Math.random() * 800;
    await new Promise((r) => setTimeout(r, delay));
    return { plan: MOCK_PLANS[1], invoices: MOCK_INVOICES };
}

export async function mockUpdatePlan(planId: string, amount: number): Promise<{ success: boolean; message: string }> {
    await new Promise((r) => setTimeout(r, 1000 + Math.random() * 500));
    if (amount < 0) throw new Error("Amount cannot be negative");
    const plan = MOCK_PLANS.find((p) => p.id === planId);
    if (!plan) throw new Error(`Plan not found: ${planId}`);
    return { success: true, message: `Switched to ${plan.name} - charged $${amount.toFixed(2)}` };
}