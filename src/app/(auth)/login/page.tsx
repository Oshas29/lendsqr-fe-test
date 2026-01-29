"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/_components/common/Button";
import { useAuth } from "../../../_providers/AuthProvider";
import styles from "./LoginPage.module.scss";

export default function LoginPage() {
  const router = useRouter();
  const { login, isAuthenticated } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isAuthenticated) {
      router.replace("/users");
    }
  }, [isAuthenticated, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please provide both email and password.");
      return;
    }
    login(email, password);
    router.push("/users");
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.formArea}>
        <div className={styles.formTitle}>Welcome!</div>
        <div className={styles.formSubtitle}>Enter details to login.</div>

        <form onSubmit={handleSubmit} className={styles.actions}>
          <div className={styles.field}>
            <input
              className={styles.input}
              type="email"
              placeholder=" "
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <label className={styles.label}>Email</label>
          </div>
          <div className={styles.field}>
            <input
              className={styles.input}
              type={showPassword ? "text" : "password"}
              placeholder=" "
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <label className={styles.label}>Password</label>
            <span
              className={styles.passwordToggle}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "HIDE" : "SHOW"}
            </span>
          </div>
          {error && (
            <div style={{ color: "var(--color-danger)", fontWeight: 700 }}>
              {error}
            </div>
          )}
          <a className={styles.forgot} href="#">
            FORGOT PASSWORD?
          </a>
          <Button type="submit" fullWidth>
            LOG IN
          </Button>
          <div className={styles.helper}>
            NB: Any credentials work for this showcase.
          </div>
        </form>
      </div>
    </div>
  );
}
