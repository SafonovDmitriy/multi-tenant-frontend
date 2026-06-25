import type { BillingInfo, BillingPlan } from "./types";

export interface BillingApi {
    getPlans(): Promise<BillingPlan[]>;
    getBillingInfo(): Promise<BillingInfo>;
    updatePlan(planId: string, amount: number): Promise<{ success: boolean; message: string }>;
}

import { mockGetBillingInfo, mockGetPlans, mockUpdatePlan } from "./mocks/billingMock";

export const billingApi: BillingApi = {
    getPlans: () => mockGetPlans(),
    getBillingInfo: () => mockGetBillingInfo(),
    updatePlan: (planId, amount) => mockUpdatePlan(planId, amount),
};