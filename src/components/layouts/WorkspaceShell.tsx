import type { ReactNode } from "react";
import Link from "next/link";
import { ActiveContextIndicator } from "@/components/context/ActiveContextIndicator";
import { WorkspaceNavigation } from "@/components/context/WorkspaceNavigation";
import styles from "./WorkspaceShell.module.css";

export function WorkspaceShell({ children }: { children: ReactNode }) {
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <Link className={styles.brand} href="/" aria-label="Retour à Socialeg">
          Socialeg
        </Link>
        <div className={styles.workspaceControls}>
          <ActiveContextIndicator />
          <WorkspaceNavigation />
        </div>
      </header>
      <main className={styles.main}>{children}</main>
      <footer className={styles.footer}>
        Le contexte actif adapte la navigation. Les autorisations sont contrôlées
        côté serveur à chaque requête.
      </footer>
    </div>
  );
}
