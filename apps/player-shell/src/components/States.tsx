import React from "react";
import styles from "./States.module.css";

export const LoadingState: React.FC<{ message?: string }> = ({
    message = "Loading...",
}) => (
    <div className={styles.loading} role="status" aria-live="polite">
        <div className={styles.spinner} />
        <span className={styles.loadingText}>{message}</span>
    </div>
);

export const ErrorState: React.FC<{
    message?: string;
    onRetry?: () => void;
}> = ({ message = "Something went wrong", onRetry }) => (
    <div className={styles.error} role="alert" aria-live="assertive">
        <div className={styles.errorIcon} aria-hidden="true">!</div>
        <p className={styles.errorMsg}>{message}</p>
        {onRetry && (
            <button className={styles.retryBtn} onClick={onRetry}>
                Try Again
            </button>
        )}
    </div>
);

export const EmptyState: React.FC<{
    title?: string;
    message?: string;
    action?: React.ReactNode;
}> = ({
    title = "Nothing here yet",
    message = "There is no content to display right now.",
    action,
}) => (
    <div className={styles.empty} role="status" aria-label={title}>
        <div className={styles.emptyIcon} aria-hidden="true">--</div>
        <h3 className={styles.emptyTitle}>{title}</h3>
        <p className={styles.emptyMsg}>{message}</p>
        {action && <div className={styles.emptyAction}>{action}</div>}
    </div>
);
