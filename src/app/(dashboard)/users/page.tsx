"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { User } from "@/_types/user";
import { FilterPanel, FilterState } from "@/_components/users/FilterPanel";
import { UserTable } from "@/_components/users/UserTable";
import { StatCard } from "@/_components/users/StatCard";
import { fetchUsers } from "@/_utils/api";
import styles from "./UsersPage.module.scss";

const initialFilters: FilterState = {
  organization: "",
  username: "",
  email: "",
  phone: "",
  date: "",
  status: "",
};

export default function UsersPage() {
  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [showFilters, setShowFilters] = useState(false);
  const [users, setUsers] = useState<User[]>([]);
  const [total, setTotal] = useState(0);
  const [totalItems, setTotalItems] = useState(0);
  const [totalActiveUsers, setTotalActiveUsers] = useState(0);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  useEffect(() => {
    const loadUsers = async () => {
      setLoading(true);
      try {
        const data = await fetchUsers(page, pageSize, filters);
        setUsers(data.users);
        setTotal(data.total);
        setTotalItems(data.filteredCount);
        setTotalActiveUsers(data.totalActiveUsers);
      } catch (error) {
        console.error("Failed to fetch users:", error);
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, [page, pageSize, filters]);

  const stats = useMemo(() => {
    return [
      {
        label: "Users",
        value: total.toString(),
        icon: "/users-users.svg",
        bg: "#df18ff1a",
      },
      {
        label: "Active Users",
        value: totalActiveUsers.toString(),
        icon: "/users-active.svg",
        bg: "#5718FF1a",
      },
      {
        label: "Users with Loans",
        value: "12,453",
        icon: "/users-loans.svg",
        bg: "#F55F441a",
      },
      {
        label: "Users with Savings",
        value: "102,453",
        icon: "/users-savings.svg",
        bg: "#FF33661a",
      },
    ];
  }, [total, totalActiveUsers]);

  const applyFilters = (next: FilterState) => {
    setFilters(next);
    setShowFilters(false);
    setPage(1); // Reset to first page when filters change
  };

  const resetFilters = () => {
    setFilters(initialFilters);
    setShowFilters(false);
    setPage(1);
  };

  return (
    <div>
      <div className={styles.header}>
        <div className={styles.title}>Users</div>
      </div>

      <div className={styles.stats}>
        {stats.map((stat) => (
          <StatCard
            key={stat.label}
            label={stat.label}
            value={stat.value}
            icon={
              <Image src={stat.icon} alt={stat.label} width={24} height={24} />
            }
            bgColor={stat.bg}
          />
        ))}
      </div>

      <div className={styles.tableArea}>
        {loading ? (
          <div style={{ padding: "2rem", textAlign: "center" }}>
            Loading users...
          </div>
        ) : (
          <UserTable
            data={users}
            onFilterClick={() => setShowFilters((v) => !v)}
            currentPage={page}
            pageSize={pageSize}
            totalItems={totalItems}
            onPageChange={setPage}
            onPageSizeChange={(size) => {
              setPageSize(size);
              setPage(1);
            }}
          />
        )}
        <FilterPanel
          visible={showFilters}
          initial={filters}
          onApply={applyFilters}
          onReset={resetFilters}
        />
      </div>
    </div>
  );
}
