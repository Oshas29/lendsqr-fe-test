"use client";

import React, { useState } from "react";
import { Button } from "@/_components/common/Button";
import { useAuth } from "@/_providers/AuthProvider";
import styles from "./Topbar.module.scss";
import Image from "next/image";

type Props = {
  onToggleSidebar: () => void;
};

export function Topbar({ onToggleSidebar }: Props) {
  const { userEmail, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const initials = userEmail ? userEmail[0]?.toUpperCase() : "L";

  return (
    <header className={styles.topbar}>
      <div className={styles.logoDiv}>
        <button
          className={styles.menu}
          onClick={onToggleSidebar}
          aria-label="Toggle navigation"
        >
          ☰
        </button>
        <div className={styles.logo}>
          <Image
            src="/logo.svg"
            alt="Lendsqr Logo"
            width={174}
            height={36}
            priority
          />
        </div>
        <div className={styles.search}>
          <input placeholder="Search for anything" />
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M15.5 15.5L20 20"
              stroke="#fff"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="11" cy="11" r="6" stroke="#fff" strokeWidth="2" />
          </svg>
        </div>
      </div>

      <div className={styles.actions}>
        <a className={styles.docs} href="#">
          Docs
        </a>
        <div className={styles.bell}>
          <Image src="/bell.svg" alt="Notifications" width={20} height={20} />
        </div>
        <div className={styles.avatar}>{initials}</div>

        <div className={styles.userSection}>
          <button
            className={styles.userButton}
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            <div className={styles.userName}>{userEmail ?? "Lendsqr User"}</div>
            <svg
              width="12"
              height="8"
              viewBox="0 0 12 8"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1 1L6 6L11 1"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          {dropdownOpen && (
            <div className={styles.dropdown}>
              <Button variant="ghost" size="sm" onClick={logout} fullWidth>
                Logout
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
