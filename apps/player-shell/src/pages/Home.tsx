
import React from "react";
import { Link } from "react-router-dom";
import { useTenant } from "@/contexts/TenantContext";
import { BrandCard } from "theme-tenant-alpha";
import styles from "./Home.module.css";

const HomePage: React.FC = () => {
    const { brandId, locale, currency, theme } = useTenant();
    return (
        <div className={styles.page}>
            <h1>Welcome to Player Shell</h1>
            <p className={styles.subtitle}>A multi-tenant frontend architecture demo.</p>
            <div className={styles.grid}>
                <BrandCard title="Current Tenant" subtitle="Active brand configuration" accentBorder>
                    <InfoRow label="Brand ID" value={brandId} />
                    <InfoRow label="Locale" value={locale} />
                    <InfoRow label="Currency" value={currency} />
                    <InfoRow label="Theme" value={theme.brandName} />
                </BrandCard>
                <BrandCard title="Quick Links" subtitle="Navigate the app">
                    <nav className={styles.quickLinks} aria-label="Quick links">
                        <Link to="/auth/login" className={styles.quickLink}>
                            <div className={styles.quickLinkTitle}>Login</div>
                            <div className={styles.quickLinkDesc}>Sign in to your account</div>
                        </Link>
                        <Link to="/account/billing" className={styles.quickLink}>
                            <div className={styles.quickLinkTitle}>Billing</div>
                            <div className={styles.quickLinkDesc}>Manage subscription and invoices</div>
                        </Link>
                    </nav>
                </BrandCard>
            </div>
        </div>
    );
};

const InfoRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
    <div className={styles.infoRow}>
        <span className={styles.infoLabel}>{label}</span>
        <span className={styles.infoValue}>{value}</span>
    </div>
);

export default HomePage;