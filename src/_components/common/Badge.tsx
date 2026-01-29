import React from "react";
import { UserStatus } from "@/_types/user";
import styles from "./Badge.module.scss";
import { classNames } from "@/_utils/classNames";

type Props = {
  status: UserStatus;
};

export function Badge({ status }: Props) {
  return (
    <span
      className={classNames(
        styles.badge,
        styles[status.toLowerCase() as keyof typeof styles],
      )}
    >
      {status}
    </span>
  );
}
