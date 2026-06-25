import React from "react";
import styles from "./BrandButton.module.css";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

export interface BrandButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    size?: ButtonSize;
    loading?: boolean;
    theme: {
        components: {
            buttonRadius: string;
        };
    };
}

export const BrandButton: React.FC<BrandButtonProps> = ({
    variant = "primary",
    size = "md",
    loading = false,
    theme,
    className,
    disabled,
    children,
    ...rest
}) => {
    const cls = [
        styles.btn,
        styles[variant],
        styles[size],
        className,
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <button
            className={cls}
            style={{ borderRadius: theme.components.buttonRadius }}
            disabled={disabled || loading}
            aria-busy={loading || undefined}
            {...rest}
        >
            {loading && <span className={styles.spinner} aria-hidden="true" />}
            {children}
        </button>
    );
};
