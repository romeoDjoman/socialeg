import type { ReactNode } from "react";
import Link from "next/link";
import styles from "./AuthShell.module.css";

type AuthShellProps = {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
  footer: ReactNode;
};

export function AuthShell({
  eyebrow,
  title,
  description,
  children,
  footer,
}: AuthShellProps) {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link className={styles.brand} href="/" aria-label="Retour à Socialeg">
          Socialeg
        </Link>
        <span className={styles.scope}>Droit social ivoirien</span>
      </header>
      <main className={styles.main}>
        <section className={styles.card} aria-labelledby="auth-title">
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h1 id="auth-title">{title}</h1>
          <p className={styles.description}>{description}</p>
          <div className={styles.content}>{children}</div>
          <footer className={styles.footer}>{footer}</footer>
        </section>
      </main>
    </div>
  );
}
