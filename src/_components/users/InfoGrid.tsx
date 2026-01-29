import React from "react";
import { UserProfile } from "@/_types/user";
import styles from "./InfoGrid.module.scss";

function SectionItem({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) {
  return (
    <div className={styles.item}>
      <div className={styles.label}>{label}</div>
      <div className={styles.value}>{value || "—"}</div>
    </div>
  );
}

type Props = {
  user: UserProfile;
};

export function InfoGrid({ user }: Props) {
  return (
    <div className={styles.section}>
      <div className={styles.heading}>Personal Information</div>
      <div className={styles.grid}>
        <SectionItem label="Full Name" value={user.fullName} />
        <SectionItem label="Phone Number" value={user.phone} />
        <SectionItem label="Email" value={user.email} />
        <SectionItem label="BVN" value={user.bvn} />
        <SectionItem label="Gender" value={user.gender} />
        <SectionItem label="Marital Status" value={user.maritalStatus} />
        <SectionItem label="Children" value={user.children} />
        <SectionItem label="Type of Residence" value={user.residenceType} />
      </div>

      <div className={styles.divider} />
      <div className={styles.heading}>Education and Employment</div>
      <div className={styles.grid}>
        <SectionItem label="Level of education" value={user.education.level} />
        <SectionItem
          label="Employment status"
          value={user.education.employmentStatus}
        />
        <SectionItem label="Sector" value={user.education.sector} />
        <SectionItem label="Duration" value={user.education.duration} />
        <SectionItem label="Office email" value={user.education.officeEmail} />
        <SectionItem
          label="Monthly income"
          value={user.education.incomeRange}
        />
        <SectionItem
          label="Loan repayment"
          value={user.education.loanRepayment}
        />
      </div>

      <div className={styles.divider} />
      <div className={styles.heading}>Socials</div>
      <div className={`${styles.grid} ${styles.gridSocials}`}>
        <SectionItem label="Twitter" value={user.socials.twitter} />
        <SectionItem label="Facebook" value={user.socials.facebook} />
        <SectionItem label="Instagram" value={user.socials.instagram} />
      </div>

      <div className={styles.divider} />
      <div className={styles.heading}>Guarantor</div>
      <div className={styles.grid}>
        <SectionItem label="Full Name" value={user.guarantor.name} />
        <SectionItem label="Phone Number" value={user.guarantor.phone} />
        <SectionItem label="Email" value={user.guarantor.email} />
        <SectionItem label="Relationship" value={user.guarantor.relationship} />
      </div>
    </div>
  );
}
