"use client";

import React, { PropsWithChildren, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Sidebar } from "@/_components/layout/Sidebar";
import { Topbar } from "@/_components/layout/Topbar";
import { useAuth } from "../../_providers/AuthProvider";
import styles from "./layout.module.scss";

export default function UsersLayout({ children }: PropsWithChildren) {
  const { isAuthenticated } = useAuth();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace("/login");
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) return null;

  return (
    <div className={styles.shell}>
      <Topbar onToggleSidebar={() => setSidebarOpen((v) => !v)} />
      <div className={styles.main}>
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className={styles.content}>{children}</main>
      </div>
    </div>
  );
}
