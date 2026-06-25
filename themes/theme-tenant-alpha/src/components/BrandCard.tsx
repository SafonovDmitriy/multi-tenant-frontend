import React, { useId } from "react";
import styles from "./BrandCard.module.css";

export interface BrandCardProps {
    title?: string;
    subtitle?: string;
    children: React.ReactNode;
    footer?: React.ReactNode;
    accentBorder?: boolean;
    className?: string;
    style?: React.CSSProperties;
}

export const BrandCard: React.FC<BrandCardProps> = ({
    title,
    subtitle,
    children,
    footer,
    accentBorder = false,
    className,
    style,
}) => {
    const titleId = useId();
    const cls = [styles.card, accentBorder ? styles.accentBorder : "", className]
        .filter(Boolean)
        .join(" ");

    return (
        <div
            className={cls}
            style={style}
            role={title ? "region" : undefined}
            aria-labelledby={title ? titleId : undefined}
        >
            {(title || subtitle) && (
                <div className={styles.header}>
                    {title && <h3 id={titleId} className={styles.title}>{title}</h3>}
                    {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
                </div>
            )}
            <div className={styles.body}>{children}</div>
            {footer && <div className={styles.footer}>{footer}</div>}
        </div>
    );
};
