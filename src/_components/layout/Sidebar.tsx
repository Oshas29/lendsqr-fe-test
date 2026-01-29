"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { classNames } from "@/_utils/classNames";
import styles from "./Sidebar.module.scss";
import Image from "next/image";

type NavItem = {
  label: string;
  href: string;
  icon: string;
  disabled?: boolean;
};

const dashboardLink: NavItem = {
  label: "Dashboard",
  href: "#",
  icon: "/home.svg",
};

const customersLinks: NavItem[] = [
  { label: "Users", href: "/users", icon: "/users.svg" },
  { label: "Guarantors", href: "#", icon: "/guarantors.svg", disabled: true },
  { label: "Loans", href: "#", icon: "/loans.svg", disabled: true },
  {
    label: "Decision Models",
    href: "#",
    icon: "/handshake.svg",
    disabled: true,
  },
  { label: "Savings", href: "#", icon: "/piggy-bank.svg", disabled: true },
  {
    label: "Loan Requests",
    href: "#",
    icon: "/loan-requests.svg",
    disabled: true,
  },
  { label: "Whitelist", href: "#", icon: "/user-check.svg", disabled: true },
  { label: "Karma", href: "#", icon: "/user-x.svg", disabled: true },
];

const businessesLinks: NavItem[] = [
  { label: "Organization", href: "#", icon: "/briefcase.svg", disabled: true },
  {
    label: "Loan Products",
    href: "#",
    icon: "/loan-requests.svg",
    disabled: true,
  },
  { label: "Savings Products", href: "#", icon: "/bank.svg", disabled: true },
  {
    label: "Fees and Charges",
    href: "#",
    icon: "/coins.svg",
    disabled: true,
  },
  { label: "Transactions", href: "#", icon: "/trx.svg", disabled: true },
  { label: "Services", href: "#", icon: "/galaxy.svg", disabled: true },
  {
    label: "Service Account",
    href: "#",
    icon: "/user-cog.svg",
    disabled: true,
  },
  { label: "Settlements", href: "#", icon: "/scroll.svg", disabled: true },
  { label: "Reports", href: "#", icon: "/chart-bar.svg", disabled: true },
];

const settingsLinks: NavItem[] = [
  { label: "Preferences", href: "#", icon: "/sliders.svg", disabled: true },
  {
    label: "Fees and Pricing",
    href: "#",
    icon: "/fees-percent.svg",
    disabled: true,
  },
  {
    label: "Audit Logs",
    href: "#",
    icon: "/clipboard-list.svg",
    disabled: true,
  },
];

type Props = {
  open: boolean;
  onClose: () => void;
};

export function Sidebar({ open, onClose }: Props) {
  const pathname = usePathname();
  const [orgDropdownOpen, setOrgDropdownOpen] = useState(false);

  const renderLink = (item: NavItem) => {
    const active = pathname.startsWith(item.href) && !item.disabled;
    const content = (
      <span className={classNames(styles.link, active && styles.active)}>
        <Image src={item.icon} alt="" width={16} height={16} />
        <span>{item.label}</span>
      </span>
    );

    if (item.disabled) {
      return (
        <div key={item.label} className={styles.link} style={{ opacity: 0.5 }}>
          {content}
        </div>
      );
    }

    return (
      <Link key={item.label} href={item.href} onClick={onClose}>
        {content}
      </Link>
    );
  };

  return (
    <aside className={classNames(styles.sidebar, open && styles.open)}>
      <div className={styles.logo}>
        <Image
          src="/logo.svg"
          alt="Lendsqr Logo"
          width={174}
          height={36}
          priority
        />
        <button
          className={styles.close}
          aria-label="Close sidebar"
          onClick={onClose}
        >
          ×
        </button>
      </div>

      <button
        className={styles.orgButton}
        onClick={() => setOrgDropdownOpen(!orgDropdownOpen)}
      >
        <Image src="/briefcase.svg" alt="" width={16} height={16} />
        <span>Switch Organization</span>
        <svg
          width="12"
          height="8"
          viewBox="0 0 12 8"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={styles.chevron}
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

      <nav className={styles.nav}>
        <Link href={dashboardLink.href} onClick={onClose}>
          <span
            className={classNames(
              styles.link,
              pathname === dashboardLink.href && styles.active,
            )}
          >
            <Image src={dashboardLink.icon} alt="" width={16} height={16} />
            <span>{dashboardLink.label}</span>
          </span>
        </Link>

        <div className={styles.sectionLabel}>Customers</div>
        {customersLinks.map(renderLink)}

        <div className={styles.sectionLabel}>Businesses</div>
        {businessesLinks.map(renderLink)}

        <div className={styles.sectionLabel}>Settings</div>
        {settingsLinks.map(renderLink)}
      </nav>
    </aside>
  );
}
