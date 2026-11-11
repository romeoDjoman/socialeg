import { PublicHeader } from "@/components/layouts/PublicHeader";
import { PublicFooter } from "@/components/layouts/PublicFooter";
import styles from "@/components/catalog/KnowledgePage.module.css";
import { laravelApi, loadLaravelCollection } from "@/server/laravel/client";

export const instant = false;

type LexiconPageProps = {
  searchParams: Promise<{ query?: string }>;
};

export default async function LexiconPage({ searchParams }: LexiconPageProps) {
  const query = (await searchParams).query?.trim().slice(0, 120) ?? "";
  const result = await loadLaravelCollection(() => laravelApi.listLexicon(query));

  return (
    <div className={styles.pageWrapper}>
      <PublicHeader />

      <main className={styles.main}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>LEXIQUE JURIDIQUE</p>
          <h1>Repères et définitions du droit social</h1>
          <p>
            Les notions clés du droit du travail et de la prévoyance sociale ivoiriens,
            validées et expliquées de façon claire.
          </p>
        </div>

        <form className={styles.searchForm} action="/lexique">
          <input
            defaultValue={query}
            name="query"
            placeholder="Rechercher un terme (ex: préavis, SMIG, licenciement, CNPS...)"
            type="search"
          />
          <button type="submit">Rechercher</button>
        </form>

        {result.state === "unavailable" && (
          <div className={styles.notice} role="status">
            Le référentiel du lexique est momentanément indisponible. Réessayez ultérieurement.
          </div>
        )}

        {result.state === "ready" && result.items.length === 0 && (
          <div className={styles.emptyState}>
            <h2>Aucune entrée trouvée</h2>
            <p>
              {query
                ? `Aucun terme ne correspond à « ${query} » pour le moment.`
                : "Les définitions validées apparaîtront ici dès leur publication."}
            </p>
          </div>
        )}

        {result.state === "ready" && result.items.length > 0 && (
          <section className={styles.entries} aria-label="Entrées du lexique">
            <p className={styles.sectionLabel}>
              {result.items.length} DÉFINITION{result.items.length > 1 ? "S" : ""}
            </p>
            {result.items.map((entry) => (
              <article className={styles.entry} key={entry.id}>
                <h2>{entry.term}</h2>
                <p>{entry.definition}</p>
              </article>
            ))}
          </section>
        )}
      </main>

      <PublicFooter />
    </div>
  );
}
