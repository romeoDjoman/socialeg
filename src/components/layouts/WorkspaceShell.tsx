import type { ReactNode } from "react";
import Link from "next/link";
import { ActiveContextIndicator } from "@/components/context/ActiveContextIndicator";
import { WorkspaceNavigation } from "@/components/context/WorkspaceNavigation";
import styles from "./WorkspaceShell.module.css";

export function WorkspaceShell({ children }: { children: ReactNode }) {
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <div className={styles.brandArea}>
          <Link className={styles.brand} href="/" aria-label="Retour à Socialeg">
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
          <span className={styles.envBadge}>Espace de travail</span>
        </div>

        <div className={styles.workspaceControls}>
          <ActiveContextIndicator />
          <WorkspaceNavigation />
        </div>
      </header>

      <main className={styles.main}>{children}</main>

      <footer className={styles.footer}>
        Plateforme certifiée en Droit Social Ivoirien • Séparation stricte des données et contrôle des accès par le serveur.
      </footer>
    </div>
  );
}
