"use client";

import { useState } from "react";
import Link from "next/link";
import { Badge } from "@/_components/common/Badge";
import { User } from "@/_types/user";
import styles from "./UserTable.module.scss";
import Image from "next/image";

type Props = {
  data: User[];
  onFilterClick: () => void;
  currentPage?: number;
  pageSize?: number;
  totalItems?: number;
  onPageChange?: (page: number) => void;
  onPageSizeChange?: (size: number) => void;
};

export function UserTable({
  data,
  onFilterClick,
  currentPage = 1,
  pageSize: externalPageSize = 10,
  totalItems,
  onPageChange,
  onPageSizeChange,
}: Props) {
  const [pageSize, setPageSize] = useState(externalPageSize);
  const [openAction, setOpenAction] = useState<string | null>(null);
  const [menuPosition, setMenuPosition] = useState<{
    top: number;
    left: number;
  } | null>(null);

  const total = totalItems ?? data.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const page = currentPage;

  const handlePageSizeChange = (newSize: number) => {
    setPageSize(newSize);
    if (onPageSizeChange) {
      onPageSizeChange(newSize);
    }
  };

  const goToPage = (next: number) => {
    const safe = Math.min(Math.max(next, 1), totalPages);
    if (onPageChange) {
      onPageChange(safe);
    }
  };

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];

    if (totalPages <= 7) {
      // Show all pages if 7 or less
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Always show first page
      pages.push(1);

      if (page > 3) {
        pages.push("...");
      }

      // Show pages around current page
      const start = Math.max(2, page - 1);
      const end = Math.min(totalPages - 1, page + 1);

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      if (page < totalPages - 2) {
        pages.push("...");
      }

      // Always show last page
      pages.push(totalPages);
    }

    return pages;
  };

  return (
    <>
      <div className={styles.tableCard}>
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                {[
                  "Organization",
                  "Username",
                  "Email",
                  "Phone number",
                  "Date joined",
                  "Status",
                  "",
                ].map((label) => (
                  <th key={label} className={styles.headCell}>
                    <span
                      className={styles.headerControl}
                      onClick={onFilterClick}
                    >
                      {label}
                      {label && (
                        <Image
                          src="/sort-icon.svg"
                          alt="Sort"
                          width={16}
                          height={16}
                        />
                      )}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((user) => (
                <tr key={user.id} className={styles.row}>
                  <td className={styles.cell}>{user.organization}</td>
                  <td className={styles.cell}>{user.username}</td>
                  <td className={`${styles.cell} ${styles.cellMuted}`}>
                    {user.email}
                  </td>
                  <td className={`${styles.cell} ${styles.cellMuted}`}>
                    {user.phone}
                  </td>
                  <td className={`${styles.cell} ${styles.cellMuted}`}>
                    {new Date(user.dateJoined).toLocaleDateString("en-NG", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </td>
                  <td className={styles.cell}>
                    <Badge status={user.status} />
                  </td>
                  <td className={`${styles.cell} ${styles.actions}`}>
                    <button
                      className={styles.actionButton}
                      aria-label="Open actions"
                      onClick={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        setMenuPosition({
                          top: rect.bottom + window.scrollY,
                          left: rect.left + window.scrollX,
                        });
                        setOpenAction((prev) =>
                          prev === user.id ? null : user.id,
                        );
                      }}
                    >
                      ⋮
                    </button>
                    {openAction === user.id && menuPosition && (
                      <div
                        className={styles.actionMenu}
                        style={{
                          top: `${menuPosition.top}px`,
                          left: `${menuPosition.left}px`,
                        }}
                      >
                        <Link
                          href={`/users/${user.id}`}
                          className={styles.actionItem}
                          onClick={() => setOpenAction(null)}
                        >
                          👁️ View Details
                        </Link>
                        <div className={styles.actionItem}>
                          📄 Blacklist User
                        </div>
                        <div className={styles.actionItem}>
                          🛠️ Activate User
                        </div>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className={styles.pagination}>
        <div className={styles.paginationLeft}>
          <span>Showing</span>
          <select
            className={styles.pageSizeSelector}
            value={pageSize}
            onChange={(e) => handlePageSizeChange(Number(e.target.value))}
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
            <option value={75}>75</option>
            <option value={100}>100</option>
          </select>
          <span>out of {totalItems}</span>
        </div>
        <div className={styles.pageControls}>
          <button
            className={styles.pageButton}
            onClick={() => goToPage(page - 1)}
            disabled={page === 1}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path
                d="M15 18l-6-6 6-6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          {getPageNumbers().map((pageNum, idx) =>
            typeof pageNum === "number" ? (
              <button
                key={idx}
                className={`${styles.pageNumber} ${page === pageNum ? styles.pageNumberActive : ""}`}
                onClick={() => goToPage(pageNum)}
              >
                {pageNum}
              </button>
            ) : (
              <span key={idx} className={styles.ellipsis}>
                {pageNum}
              </span>
            ),
          )}
          <button
            className={styles.pageButton}
            onClick={() => goToPage(page + 1)}
            disabled={page === totalPages}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path
                d="M9 18l6-6-6-6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </>
  );
}
