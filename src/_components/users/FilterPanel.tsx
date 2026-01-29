"use client";

import React, { useEffect, useState } from "react";
import { Button } from "@/_components/common/Button";
import { UserStatus } from "@/_types/user";
import styles from "./FilterPanel.module.scss";

export type FilterState = {
  organization: string;
  username: string;
  email: string;
  phone: string;
  date: string;
  status: "" | UserStatus;
};

type Props = {
  visible: boolean;
  initial: FilterState;
  onApply: (filters: FilterState) => void;
  onReset: () => void;
};

export function FilterPanel({ visible, initial, onApply, onReset }: Props) {
  const [filters, setFilters] = useState<FilterState>(initial);

  useEffect(() => {
    setFilters(initial);
  }, [initial]);

  if (!visible) return null;

  const handleChange = (
    key: keyof FilterState,
    value: FilterState[keyof FilterState],
  ) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleReset = () => {
    setFilters(initial);
    onReset();
  };

  return (
    <div className={styles.panel}>
      <div className={styles.row}>
        <label className={styles.label}>Organization</label>
        <select
          className={styles.select}
          value={filters.organization}
          onChange={(e) => handleChange("organization", e.target.value)}
        >
          <option value="">Select</option>
          <option value="Lendsqr">Lendsqr</option>
          <option value="Irorun">Irorun</option>
          <option value="Lendstar">Lendstar</option>
        </select>
      </div>
      <div className={styles.row}>
        <label className={styles.label}>Username</label>
        <input
          className={styles.input}
          placeholder="User"
          value={filters.username}
          onChange={(e) => handleChange("username", e.target.value)}
        />
      </div>
      <div className={styles.row}>
        <label className={styles.label}>Email</label>
        <input
          className={styles.input}
          type="email"
          placeholder="Email"
          value={filters.email}
          onChange={(e) => handleChange("email", e.target.value)}
        />
      </div>
      <div className={styles.row}>
        <label className={styles.label}>Date</label>
        <input
          className={styles.date}
          type="date"
          value={filters.date}
          onChange={(e) => handleChange("date", e.target.value)}
        />
      </div>
      <div className={styles.row}>
        <label className={styles.label}>Phone Number</label>
        <input
          className={styles.input}
          placeholder="Phone"
          value={filters.phone}
          onChange={(e) => handleChange("phone", e.target.value)}
        />
      </div>
      <div className={styles.row}>
        <label className={styles.label}>Status</label>
        <select
          className={styles.select}
          value={filters.status}
          onChange={(e) =>
            handleChange("status", e.target.value as FilterState["status"])
          }
        >
          <option value="">Select</option>
          <option value="Active">Active</option>
          <option value="Pending">Pending</option>
          <option value="Blacklisted">Blacklisted</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>
      <div className={styles.actions}>
        <Button variant="ghost" fullWidth onClick={handleReset}>
          Reset
        </Button>
        <Button fullWidth onClick={() => onApply(filters)}>
          Filter
        </Button>
      </div>
    </div>
  );
}
