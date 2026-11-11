"use client";

import Link from "next/link";
import { useWorkspaceContext } from "./WorkspaceContextProvider";
import { getWorkspaceDashboardHref } from "./workspace-context";
import styles from "./WorkspaceNavigation.module.css";

export function WorkspaceNavigation() {
  const { activeContext, availableContexts } = useWorkspaceContext();
  const selectedContext = availableContexts.find((context) => context.id === activeContext);

  return (
    <nav className={styles.navigation} aria-label="Navigation de l’espace de travail">
      {selectedContext ? (
        <Link className={styles.dashboardLink} href={getWorkspaceDashboardHref(selectedContext)}>
          Mon espace
        </Link>
      ) : null}
      <Link className={styles.contextLink} href="/dossiers">
        Dossiers
      </Link>
      <Link className={styles.contextLink} href="/documents">
        Documents
      </Link>
      <Link className={styles.contextLink} href="/organisations">
        Organisations
      </Link>
      <Link className={styles.contextLink} href="/favoris">
        Favoris
      </Link>
      <Link className={styles.contextLink} href="/notifications">
        Notifications
      </Link>
      <Link className={styles.contextLink} href="/compte">
        Compte
      </Link>
      <Link className={styles.contextLink} href="/espace">
        Changer de contexte
      </Link>
    </nav>
  );
}
