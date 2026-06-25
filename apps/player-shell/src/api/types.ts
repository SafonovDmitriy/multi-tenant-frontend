export interface LoginCredentials { email: string; password: string; }
export interface AuthUser { id: string; email: string; name: string; }
export interface AuthResponse { user: AuthUser; token: string; }
export interface BillingPlan { id: string; name: string; price: number; currency: string; interval: "monthly" | "yearly"; features: string[]; }
export interface Invoice { id: string; planId: string; amount: number; currency: string; status: "paid" | "pending" | "failed"; createdAt: string; }
export interface BillingInfo { plan: BillingPlan | null; invoices: Invoice[]; }