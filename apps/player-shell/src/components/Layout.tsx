import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useTenant } from "@/contexts/TenantContext";
import styles from "./Layout.module.css";

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { brandId } = useTenant();
    const location = useLocation();

    const links = [
        { to: "/", label: "Home" },
        { to: "/auth/login", label: "Login" },
        { to: "/account/billing", label: "Billing" },
    ];

    return (
        <div className={styles.shell}>
            <header className={styles.header}>
                <div className={styles.brand}>
                    <span className={styles.brandName}>Player</span>
                    <span className={styles.badge}>{brandId}</span>
                </div>

                <nav aria-label="Main navigation">
                    <ul className={styles.navList}>
                        {links.map((link) => {
                            const isActive = location.pathname === link.to;
                            return (
                                <li key={link.to}>
                                    <Link
                                        to={link.to}
                                        className={`${styles.navLink} ${isActive ? styles.active : ""}`}
                                        aria-current={isActive ? "page" : undefined}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>
            </header>

            <main className={styles.main}>{children}</main>
        </div>
    );
};