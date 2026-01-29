import React, { PropsWithChildren } from "react";
import styles from "./Card.module.scss";
import { classNames } from "@/_utils/classNames";

type Props = PropsWithChildren<{
  className?: string;
}>;

export function Card({ children, className }: Props) {
  return <div className={classNames(styles.card, className)}>{children}</div>;
}
