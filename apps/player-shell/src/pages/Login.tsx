import React, { useId, useState } from "react";
import { useTenant } from "@/contexts/TenantContext";
import { BrandButton, BrandCard } from "theme-tenant-alpha";
import { identityApi } from "@/api/identityApi";
import type { AuthUser } from "@/api/types";
import styles from "./Login.module.css";

function validateEmail(email: string) {
    if (!email.trim()) return "Email is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Please enter a valid email address";
    return null;
}

function validatePassword(pw: string) {
    if (!pw) return "Password is required";
    if (pw.length < 6) return "Password must be at least 6 characters";
    return null;
}

const LoginPage: React.FC = () => {
    const { theme } = useTenant();
    const emailErrorId = useId();
    const passwordErrorId = useId();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState<{ email?: string | null; password?: string | null }>({});
    const [touched, setTouched] = useState<Record<string, boolean>>({});
    const [loading, setLoading] = useState(false);
    const [apiError, setApiError] = useState<string | null>(null);
    const [user, setUser] = useState<AuthUser | null>(null);

    const handleBlur = (field: "email" | "password") => {
        setTouched((prev) => ({ ...prev, [field]: true }));
        const fn = field === "email" ? validateEmail : validatePassword;
        const val = field === "email" ? email : password;
        setErrors((prev) => ({ ...prev, [field]: fn(val) }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setApiError(null);
        const emailErr = validateEmail(email);
        const pwErr = validatePassword(password);
        setErrors({ email: emailErr, password: pwErr });
        setTouched({ email: true, password: true });
        if (emailErr || pwErr) return;
        setLoading(true);
        try {
            const res = await identityApi.login({ email, password });
            setUser(res.user);
        } catch (err) {
            setApiError(err instanceof Error ? err.message : "Login failed");
        } finally {
            setLoading(false);
        }
    };

    if (user) {
        return (
            <div className={styles.wrapper}>
                <BrandCard title="Welcome back!" accentBorder>
                    <div className={styles.success}>
                        <div className={styles.successIcon}>OK</div>
                        <p className={styles.successMsg}>Signed in as <strong>{user.email}</strong></p>
                        <BrandButton theme={theme} variant="outline" size="sm" onClick={() => { setUser(null); setEmail(""); setPassword(""); }}>Sign Out</BrandButton>
                    </div>
                </BrandCard>
            </div>
        );
    }

    return (
        <div className={styles.wrapper}>
            <BrandCard title="Sign In" accentBorder>
                <form className={styles.form} onSubmit={handleSubmit}>
                    <div className={styles.field}>
                        <label htmlFor="login-email">Email</label>
                        <input id="login-email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} onBlur={() => handleBlur("email")} className={errors.email && touched.email ? styles.hasError : ""} aria-invalid={!!(errors.email && touched.email)} aria-describedby={errors.email && touched.email ? emailErrorId : undefined} />
                        {errors.email && touched.email && <p id={emailErrorId} className={styles.fieldError}>{errors.email}</p>}
                    </div>
                    <div className={styles.field}>
                        <label htmlFor="login-password">Password</label>
                        <input id="login-password" type="password" autoComplete="current-password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} onBlur={() => handleBlur("password")} className={errors.password && touched.password ? styles.hasError : ""} aria-invalid={!!(errors.password && touched.password)} aria-describedby={errors.password && touched.password ? passwordErrorId : undefined} />
                        {errors.password && touched.password && <p id={passwordErrorId} className={styles.fieldError}>{errors.password}</p>}
                    </div>
                    {apiError && <div className={styles.apiError} role="alert" aria-live="assertive">{apiError}</div>}
                    <BrandButton theme={theme} type="submit" loading={loading} className={styles.submitBtn}>Sign In</BrandButton>
                </form>
            </BrandCard>
            <p className={styles.hint}>Demo: test@gmail.com / password123</p>
        </div>
    );
};
export default LoginPage;
