import Link from "next/link";
import { CatalogPage } from "@/components/catalog/CatalogPage";
import styles from "@/components/catalog/KnowledgePage.module.css";
import { laravelApi, loadLaravelCollection } from "@/server/laravel/client";

export const instant = false;

type LexiconPageProps = {
  searchParams: Promise<{ query?: string }>;
};

export default async function LexiconPage({ searchParams }: LexiconPageProps) {
  const query = (await searchParams).query?.trim().slice(0, 120) ?? "";
  const result = await loadLaravelCollection(() => laravelApi.listLexicon(query));

  if (result.state !== "ready") {
    return (
      <CatalogPage
        description="Les entrées publiées du lexique sont partagées entre les applications Socialeg."
        eyebrow="LEXIQUE"
        items={[]}
        state={result.state}
        title="Repères et définitions"
      />
    );
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link className={styles.brand} href="/">Socialeg</Link>
        <Link className={styles.backLink} href="/actualites">Explorer les contenus →</Link>
      </header>
      <main className={styles.main}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>LEXIQUE</p>
          <h1>Repères et définitions</h1>
          <p>Les entrées affichées proviennent du référentiel publié dans Laravel.</p>
        </div>
        <form className={styles.searchForm} action="/lexique">
          <input defaultValue={query} name="query" placeholder="Rechercher un terme" type="search" />
          <button type="submit">Rechercher</button>
        </form>
        {result.items.length === 0 ? (
          <div className={styles.emptyState}>
            <h2>Aucune entrée publiée</h2>
            <p>Les définitions validées apparaîtront ici dès leur publication.</p>
          </div>
        ) : (
          <section className={styles.entries} aria-label="Entrées du lexique">
            {result.items.map((entry) => (
              <article className={styles.entry} key={entry.id}>
                <h2>{entry.term}</h2>
                <p>{entry.definition}</p>
              </article>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}
