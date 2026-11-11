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
        <Link className={styles.brand} href="/" aria-label="Retour à l'accueil Socialeg">
          <svg
            aria-hidden="true"
            viewBox="0 0 139 64"
            fill="currentColor"
            style={{ height: 18, width: 39 }}
          >
            <path d="M84.3504 64H48.1695V47.315L32.569 63.9989 0 63.9841V29.9515L28.31 0H67.4439V15.9214L82.6881 0H116.593V26.1874H139V64H99.1163V48.208L84.3504 64Z" />
          </svg>
          <span>Socialeg</span>
        </Link>
        <Link className={styles.backHomeLink} href="/">
          ← Retour à l’accueil
        </Link>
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
