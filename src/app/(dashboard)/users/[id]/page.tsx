"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { InfoGrid } from "@/_components/users/InfoGrid";
import { UserSummary } from "@/_components/users/UserSummary";
import { Button } from "@/_components/common/Button";
import { UserProfile } from "@/_types/user";
import { fetchUserById } from "@/_utils/api";
import { cacheUser, getCachedUser } from "@/_utils/indexedDB";
import styles from "./UserDetailPage.module.scss";

export default function UserDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const loadUser = async () => {
      setLoading(true);
      setError(false);

      // Try to get from IndexedDB first
      const cached = await getCachedUser(id);
      if (cached) {
        setUser(cached);
        setLoading(false);
        // Fetch fresh data in background
        fetchUserById(id).then((freshUser) => {
          if (freshUser) {
            setUser(freshUser);
            cacheUser(freshUser);
          }
        });
        return;
      }

      // Fetch from API
      try {
        const fetchedUser = await fetchUserById(id);
        if (fetchedUser) {
          setUser(fetchedUser);
          await cacheUser(fetchedUser);
        } else {
          setError(true);
        }
      } catch (err) {
        console.error("Failed to fetch user:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, [id]);

  if (loading) {
    return (
      <div style={{ padding: "2rem", textAlign: "center" }}>
        Loading user details...
      </div>
    );
  }

  if (error || !user) {
    return (
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h2>User not found</h2>
        <Link href="/users" style={{ color: "var(--color-primary)" }}>
          Back to Users
        </Link>
      </div>
    );
  }

  return (
    <div>
      <Link className={styles.back} href="/users">
        ← Back to Users
      </Link>
      <div className={styles.header}>
        <div className={styles.title}>User Details</div>
        <div className={styles.headerActions}>
          <Button variant="outline">Blacklist User</Button>
          <Button>Activate User</Button>
        </div>
      </div>

      <UserSummary user={user} />
      <div style={{ marginTop: "1.2rem" }}>
        <InfoGrid user={user} />
      </div>
    </div>
  );
}
