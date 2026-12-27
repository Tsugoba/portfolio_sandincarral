import type { ReactNode } from "react";
import styles from "./CodeWindow.module.css";

export function CodeWindow({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <figure className={styles.window}>
      <figcaption className={styles.bar}>{title}</figcaption>
      {children}
    </figure>
  );
}
