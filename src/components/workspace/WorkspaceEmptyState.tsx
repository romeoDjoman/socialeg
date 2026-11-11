import Link from "next/link";
import styles from "./WorkspaceEmptyState.module.css";

type WorkspaceEmptyStateProps = {
  eyebrow: string;
  title: string;
  description: string;
  privacyNote: string;
};

export function WorkspaceEmptyState({
  eyebrow,
  title,
  description,
  privacyNote,
}: WorkspaceEmptyStateProps) {
  return (
    <section className={styles.page} aria-labelledby="empty-state-title">
      <header className={styles.header}>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h1 id="empty-state-title">{title}</h1>
        <p className={styles.description}>{description}</p>
      </header>

      <div className={styles.emptyCard}>
        <span className={styles.icon} aria-hidden="true" />
        <div>
          <h2>Aucun élément à afficher</h2>
          <p>
            Cet espace sera raccordé lorsqu’un compte, un contexte autorisé et
            les fonctionnalités correspondantes auront été activés.
          </p>
        </div>
      </div>

      <aside className={styles.privacyNote}>
        <span className={styles.noteDot} aria-hidden="true" />
        <p>{privacyNote}</p>
      </aside>

      <Link className={styles.backLink} href="/espace">
        Revenir au choix de contexte →
      </Link>
    </section>
  );
}
