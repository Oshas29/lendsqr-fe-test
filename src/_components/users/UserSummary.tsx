import React from "react";
import { UserProfile } from "@/_types/user";
import styles from "./UserSummary.module.scss";

const tabs = [
  "General Details",
  "Documents",
  "Bank Details",
  "Loans",
  "Savings",
  "App and System",
];

type Props = {
  user: UserProfile;
  activeTab?: string;
};

export function UserSummary({ user, activeTab = "General Details" }: Props) {
  const initials = user.fullName
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className={styles.summary}>
      <div className={styles.top}>
        <div
          className={styles.avatar}
          style={{ background: user.avatarColor ?? "#39cdcc" }}
        >
          {initials}
        </div>
        <div className={styles.identity}>
          <div className={styles.name}>{user.fullName}</div>
          <div className={styles.username}>{user.id}</div>
        </div>
        <div className={styles.tierCard}>
          <div className={styles.tierLabel}>User&apos;s Tier</div>
          <div className={styles.stars}>
            {[1, 2, 3].map((star) => (
              <span key={star}>{star <= user.tier ? "★" : "☆"}</span>
            ))}
          </div>
        </div>
        <div className={styles.balance}>
          <div className={styles.balanceValue}>{user.balance}</div>
          <div className={styles.balanceMeta}>
            {user.accountNumber}/{user.bank}
          </div>
        </div>
      </div>
      <div className={styles.tabs}>
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`${styles.tab} ${tab === activeTab ? styles.tabActive : ""}`}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
}
