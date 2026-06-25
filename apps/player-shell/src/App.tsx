import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { TenantProvider } from "@/contexts/TenantContext";
import type { BrandId, Locale, Currency } from "@/contexts/TenantContext";
import { Layout } from "@/components/Layout";
import HomePage from "@/pages/Home";
import LoginPage from "@/pages/Login";
import BillingPage from "@/pages/Billing";

const App: React.FC = () => {
    const [brandId, setBrandId] = useState<BrandId>("tenant-alpha");
    const [locale, setLocale] = useState<Locale>("en");
    const [currency, setCurrency] = useState<Currency>("USD");
    return (
        <TenantProvider brandId={brandId} locale={locale} currency={currency}>
            <BrowserRouter>
                <div data-brand={brandId} style={{ minHeight: "100vh" }}>
                    <div style={{ backgroundColor: "#1e293b", color: "#e2e8f0", padding: "6px 16px", fontSize: "12px", display: "flex", gap: "16px", alignItems: "center" }}>
                        <span style={{ fontWeight: 600, opacity: 0.7 }}>Tenant:</span>
                        <label style={{ display: "flex", alignItems: "center", gap: "4px" }}>Brand:
                            <select value={brandId} onChange={(e) => setBrandId(e.target.value as BrandId)}><option value="tenant-alpha">Acme Corp</option><option value="fallback">Sunset</option></select>
                        </label>
                        <label style={{ display: "flex", alignItems: "center", gap: "4px" }}>Locale:
                            <select value={locale} onChange={(e) => setLocale(e.target.value as Locale)}><option value="en">EN</option><option value="uk">UK</option><option value="de">DE</option></select>
                        </label>
                        <label style={{ display: "flex", alignItems: "center", gap: "4px" }}>Currency:
                            <select value={currency} onChange={(e) => setCurrency(e.target.value as Currency)}><option value="USD">USD</option><option value="EUR">EUR</option><option value="UAH">UAH</option></select>
                        </label>
                    </div>
                    <Layout><Routes><Route path="/" element={<HomePage />} /><Route path="/auth/login" element={<LoginPage />} /><Route path="/account/billing" element={<BillingPage />} /></Routes></Layout>
                </div>
            </BrowserRouter>
        </TenantProvider>
    );
};
export default App;
