import React from "react";
import styles from "./StatCard.module.scss";

type Props = {
  label: string;
  value: string;
  bgColor: string;
  icon: React.ReactNode;
};

export function StatCard({ label, value, bgColor, icon }: Props) {
  return (
    <div className={styles.card}>
      <div className={styles.icon} style={{ background: bgColor }}>
        {icon}
      </div>
      <div className={styles.label}>{label}</div>
      <div className={styles.value}>{value}</div>
    </div>
  );
}
