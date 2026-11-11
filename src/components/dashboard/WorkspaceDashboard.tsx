import Link from "next/link";
import styles from "./WorkspaceDashboard.module.css";

type DashboardCard = {
  title: string;
  description: string;
  href?: string;
};

type WorkspaceDashboardProps = {
  audience: "Employeur / RH" | "Salarié / assuré";
  title: string;
  description: string;
  cards: DashboardCard[];
  stats?: Array<{ label: string; value: number | string }>;
};

export function WorkspaceDashboard({
  audience,
  title,
  description,
  cards,
  stats,
}: WorkspaceDashboardProps) {
  return (
    <section className={styles.dashboard} aria-labelledby="dashboard-title">
      <header className={styles.header}>
        <p className={styles.eyebrow}>{audience.toUpperCase()}</p>
        <h1 id="dashboard-title">{title}</h1>
        <p className={styles.description}>{description}</p>
      </header>

      {stats && stats.length > 0 && (
        <div className={styles.statsRow}>
          {stats.map((s) => (
            <div key={s.label} className={styles.statItem}>
              <span className={styles.statVal}>{s.value}</span>
              <span className={styles.statLbl}>{s.label}</span>
            </div>
          ))}
        </div>
      )}

      <aside className={styles.prototypeNotice} aria-label="État de l’espace">
        <span className={styles.noticeDot} aria-hidden="true" />
        <p>
          <strong>Espace de travail.</strong> Les dossiers, documents, favoris
          et notifications utilisent les autorisations gérées par Laravel quand
          la connexion au backend est disponible.
        </p>
      </aside>

      <section className={styles.section} aria-labelledby="tools-title">
        <div className={styles.sectionHeader}>
          <p className={styles.sectionLabel}>VOTRE ESPACE</p>
          <h2 id="tools-title">Les premières rubriques</h2>
        </div>
        <div className={styles.grid}>
          {cards.map((card) => (
            <article key={card.title} className={styles.card}>
              <span className={styles.cardStatus}>{card.href ? "Disponible" : "À venir"}</span>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              {card.href ? (
                <Link className={styles.cardLink} href={card.href}>
                  Ouvrir →
                </Link>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <Link className={styles.contextLink} href="/espace">
        Changer de contexte →
      </Link>
    </section>
  );
}
