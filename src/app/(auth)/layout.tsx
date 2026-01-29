import React, { PropsWithChildren } from "react";
import Image from "next/image";
import styles from "./layout.module.scss";

export default function AuthLayout({ children }: PropsWithChildren) {
  return (
    <div className={styles.layout}>
      <div className={styles.leftPanel}>
        <div className={styles.logo}>
          <Image
            src="/logo.svg"
            alt="Lendsqr Logo"
            width={174}
            height={36}
            priority
          />
        </div>
        <div className={styles.heroImageWrapper}>
          <Image
            src="/auth-hero.svg"
            alt="Login Hero"
            width={600}
            height={338}
            priority
          />
        </div>
      </div>
      <div className={styles.contentPanel}>{children}</div>
    </div>
  );
}
