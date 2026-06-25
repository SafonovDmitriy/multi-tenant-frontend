import React, { useEffect, useState } from "react";
import { useTenant } from "@/contexts/TenantContext";
import { BrandButton, BrandCard } from "theme-tenant-alpha";
import { billingApi } from "@/api/billingApi";
import type { BillingInfo, BillingPlan } from "@/api/types";
import { LoadingState, ErrorState, EmptyState } from "@/components/States";
import { formatCurrency } from "@/utils/formatCurrency";
import styles from "./Billing.module.css";

function validateAmount(amount: string) {
    if (!amount.trim()) return "Amount is required";
    const num = Number(amount);
    if (isNaN(num)) return "Amount must be a number";
    if (num <= 0) return "Amount must be greater than zero";
    if (num > 10000) return "Amount exceeds maximum ($10,000)";
    return null;
}

const BillingPage: React.FC = () => {
    const { currency, locale, theme } = useTenant();
    const [info, setInfo] = useState<BillingInfo | null>(null);
    const [plans, setPlans] = useState<BillingPlan[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
    const [customAmount, setCustomAmount] = useState("");
    const [amountError, setAmountError] = useState<string | null>(null);
    const [updateLoading, setUpdateLoading] = useState(false);
    const [updateSuccess, setUpdateSuccess] = useState<string | null>(null);

    const fetchData = async () => {
        setLoading(true);
        setError(null);
        try {
            const [billingInfo, planList] = await Promise.all([billingApi.getBillingInfo(), billingApi.getPlans()]);
            setInfo(billingInfo);
            setPlans(planList);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to load billing data");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchData(); }, []);

    const handlePlanUpdate = async () => {
        setAmountError(null);
        setUpdateSuccess(null);
        if (!selectedPlan) return;
        const err = validateAmount(customAmount);
        if (err) { setAmountError(err); return; }
        setUpdateLoading(true);
        try {
            const result = await billingApi.updatePlan(selectedPlan, Number(customAmount));
            setUpdateSuccess(result.message);
            const updated = await billingApi.getBillingInfo();
            setInfo(updated);
        } catch (err) {
            setAmountError(err instanceof Error ? err.message : "Update failed");
        } finally {
            setUpdateLoading(false);
        }
    };

    if (loading) return <LoadingState message="Loading billing information..." />;
    if (error) return <ErrorState message={error} onRetry={fetchData} />;
    if (!info || (!info.plan && info.invoices.length === 0)) {
        return <EmptyState title="No billing data" message="We could not find any billing information for your account." action={<BrandButton theme={theme} onClick={fetchData}>Load Billing Data</BrandButton>} />;
    }
    return (
        <div className={styles.page}>
            <h1>Billing & Subscription</h1>
            <div className={styles.grid}>
                <BrandCard title="Current Plan" subtitle="Your active subscription" accentBorder>
                    {info.plan ? (
                        <div className={styles.planInfo}>
                            <div className={styles.planHeader}>
                                <span className={styles.planName}>{info.plan.name}</span>
                                <span className={styles.planPrice}>{formatCurrency(info.plan.price, currency, locale)}<span className={styles.planInterval}>/{info.plan.interval}</span></span>
                            </div>
                            <ul className={styles.planFeatures}>{info.plan.features.map((f) => <li key={f}>{f}</li>)}</ul>
                        </div>
                    ) : (
                        <p className={styles.noPlan}>No active subscription</p>
                    )}
                </BrandCard>
                <BrandCard title="Change Plan" subtitle="Switch to a different tier">
                    <div className={styles.changeForm}>
                        <div className={styles.planOptions}>
                            {plans.map((p) => (
                                <label key={p.id} className={`${styles.planOption} ${selectedPlan === p.id ? styles.selected : ""}`}><input type="radio" name="plan" value={p.id} checked={selectedPlan === p.id} onChange={() => setSelectedPlan(p.id)} /><div><div className={styles.planOptionName}>{p.name}</div><div className={styles.planOptionPrice}>{formatCurrency(p.price, currency, locale)}/{p.interval}</div></div></label>
                            ))}
                        </div>
                        {selectedPlan && (
                            <div className={styles.amountField}>
                                <label htmlFor="billing-amount">Custom Amount ({currency})</label>
                                <input id="billing-amount" type="number" step="0.01" placeholder="Enter amount" value={customAmount} onChange={(e) => setCustomAmount(e.target.value)} className={amountError ? styles.hasError : ""} />
                                {amountError && <p className={styles.amountError}>{amountError}</p>}
                            </div>
                        )}
                        {updateSuccess && <div className={styles.successMsg}>{updateSuccess}</div>}
                        <BrandButton theme={theme} loading={updateLoading} disabled={!selectedPlan} onClick={handlePlanUpdate}>Update Plan</BrandButton>
                    </div>
                </BrandCard>
                <BrandCard title="Invoice History" subtitle="Recent billing activity" className={styles.fullWidth}>
                    {info.invoices.length === 0 ? (
                        <EmptyState title="No invoices" message="You do not have any invoices yet." />
                    ) : (
                        <div style={{ overflowX: "auto" }}>
                            <table className={styles.table}>
                                <thead><tr><th>Invoice</th><th>Date</th><th className={styles.right}>Amount</th><th className={styles.center}>Status</th></tr></thead>
                                <tbody>{info.invoices.map((inv) => (
                                    <tr key={inv.id}><td>{inv.id}</td><td>{new Date(inv.createdAt).toLocaleDateString()}</td><td className={styles.right}>{formatCurrency(inv.amount, currency, locale)}</td><td className={styles.center}><StatusBadge status={inv.status} /></td></tr>
                                ))}</tbody>
                            </table>
                        </div>
                    )}
                </BrandCard>
            </div>
        </div>
    );
};

const StatusBadge: React.FC<{ status: "paid" | "pending" | "failed" }> = ({ status }) => {
    const map: Record<string, { cls: string; label: string }> = { paid: { cls: styles.badgePaid, label: "Paid" }, pending: { cls: styles.badgePending, label: "Pending" }, failed: { cls: styles.badgeFailed, label: "Failed" } };
    const { cls, label } = map[status] ?? map.pending;
    return <span className={`${styles.badge} ${cls}`}>{label}</span>;
};
export default BillingPage;
