import React, { createContext, useContext, useMemo } from "react";
import type { ThemeConfig } from "theme-tenant-alpha";
import { themeConfig as alphaTheme } from "theme-tenant-alpha";
import { fallbackTheme } from "@/themes/fallback";

export type BrandId = "tenant-alpha" | "fallback";
export type Locale = "en" | "uk" | "de";
export type Currency = "USD" | "EUR" | "UAH";

export interface TenantContextValue {
    brandId: BrandId;
    locale: Locale;
    currency: Currency;
    theme: ThemeConfig;
}

const themeRegistry: Record<BrandId, ThemeConfig> = {
    "tenant-alpha": alphaTheme,
    fallback: fallbackTheme,
};

const TenantContext = createContext<TenantContextValue | null>(null);

export const TenantProvider: React.FC<{
    brandId?: BrandId;
    locale?: Locale;
    currency?: Currency;
    children: React.ReactNode;
}> = ({ brandId = "tenant-alpha", locale = "en", currency = "USD", children }) => {
    const value = useMemo<TenantContextValue>(() => {
        const theme = themeRegistry[brandId] ?? themeRegistry.fallback;
        return { brandId, locale, currency, theme };
    }, [brandId, locale, currency]);

    return <TenantContext.Provider value={value}>{children}</TenantContext.Provider>;
};

export function useTenant(): TenantContextValue {
    const ctx = useContext(TenantContext);
    if (!ctx) throw new Error("useTenant must be used within a <TenantProvider>");
    return ctx;
}
