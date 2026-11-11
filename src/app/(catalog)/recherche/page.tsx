import Link from "next/link";
import styles from "@/components/catalog/KnowledgePage.module.css";
import { isLaravelApiConfigured, laravelApi } from "@/server/laravel/client";

export const instant = false;

type SearchPageProps = {
  searchParams: Promise<{ query?: string }>;
};

type SearchResult = {
  id: number;
  category: string;
  title: string;
  description: string | null;
  href: string;
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const query = (await searchParams).query?.trim().slice(0, 120) ?? "";
  let results: SearchResult[] = [];
  let state: "idle" | "unavailable" | "ready" = query ? "ready" : "idle";

  if (query && isLaravelApiConfigured()) {
    try {
      const [news, legalDocuments, analyses, resources] = await Promise.all([
        laravelApi.listNews(query),
        laravelApi.listLegalDocuments(query),
        laravelApi.listAnalyses(query),
        laravelApi.listResources(query),
      ]);
      results = [
        ...news.map((item) => ({
          id: item.id,
          category: "Actualité",
          title: item.title,
          description: item.excerpt,
          href: `/actualites/${item.id}`,
        })),
        ...legalDocuments.map((item) => ({
          id: item.id,
          category: "Texte / document",
          title: item.title,
          description: item.description,
          href: `/textes/${item.id}`,
        })),
        ...analyses.map((item) => ({
          id: item.id,
          category: "Analyse",
          title: item.title,
          description: item.excerpt,
          href: `/analyses/${item.id}`,
        })),
        ...resources.map((item) => ({
          id: item.id,
          category: "Ressource",
          title: item.title,
          description: item.description,
          href: `/ressources/${item.id}`,
        })),
      ];
    } catch {
      state = "unavailable";
    }
  } else if (query) {
    state = "unavailable";
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link className={styles.brand} href="/">Socialeg</Link>
        <Link className={styles.backLink} href="/actualites">Explorer les contenus →</Link>
      </header>
      <main className={styles.main}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>RECHERCHE</p>
          <h1>Rechercher dans Socialeg</h1>
          <p>La recherche interroge les contenus publiés du backend partagé avec l’application mobile.</p>
        </div>
        <form className={styles.searchForm} action="/recherche">
          <input defaultValue={query} name="query" placeholder="Mot-clé ou expression" type="search" />
          <button type="submit">Rechercher</button>
        </form>
        {state === "idle" ? (
          <div className={styles.emptyState}>
            <h2>Commencez une recherche</h2>
            <p>Saisissez un mot-clé pour parcourir les actualités, textes, analyses et ressources publiés.</p>
          </div>
        ) : null}
        {state === "unavailable" ? (
          <div className={styles.notice} role="status">
            La recherche est momentanément indisponible. Vérifiez la connexion au backend Laravel puis réessayez.
          </div>
        ) : null}
        {state === "ready" && results.length === 0 ? (
          <div className={styles.emptyState}>
            <h2>Aucun résultat</h2>
            <p>Aucun contenu publié ne correspond à « {query} ».</p>
          </div>
        ) : null}
        {state === "ready" && results.length > 0 ? (
          <section className={styles.resultGroups} aria-label="Résultats de recherche">
            <p className={styles.sectionLabel}>{results.length} RÉSULTAT{results.length > 1 ? "S" : ""}</p>
            {results.map((result) => (
              <article className={styles.result} key={`${result.category}:${result.id}`}>
                <p className={styles.resultLabel}>{result.category}</p>
                <h2>{result.title}</h2>
                {result.description ? <p>{result.description}</p> : null}
                <Link href={result.href}>Ouvrir le contenu →</Link>
              </article>
            ))}
          </section>
        ) : null}
      </main>
    </div>
  );
}
