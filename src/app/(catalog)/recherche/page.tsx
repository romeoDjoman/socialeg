import Link from "next/link";
import { PublicHeader } from "@/components/layouts/PublicHeader";
import { PublicFooter } from "@/components/layouts/PublicFooter";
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
          category: "Texte / Document",
          title: item.title,
          description: item.description || item.officialSource,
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
    <div className={styles.pageWrapper}>
      <PublicHeader />

      <main className={styles.main}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>RECHERCHE GLOBALE</p>
          <h1>Rechercher dans Socialeg</h1>
          <p>
            Parcourez simultanément les 47 textes légaux, l’actualité sociale, la doctrine
            et les ressources méthodologiques de référence.
          </p>
        </div>

        <form className={styles.searchForm} action="/recherche">
          <input
            defaultValue={query}
            name="query"
            placeholder="Ex : préavis, accident du travail, décompte, CDD..."
            type="search"
          />
          <button type="submit">Rechercher</button>
        </form>

        {state === "idle" && (
          <div className={styles.emptyState}>
            <h2>Commencez une recherche</h2>
            <p>Saisissez un mot-clé pour interroger l’ensemble des sources du droit social ivoirien.</p>
          </div>
        )}

        {state === "unavailable" && (
          <div className={styles.notice} role="status">
            La recherche est momentanément indisponible. Réessayez ultérieurement.
          </div>
        )}

        {state === "ready" && results.length === 0 && (
          <div className={styles.emptyState}>
            <h2>Aucun résultat trouvé</h2>
            <p>Aucun document ou article publié ne correspond à « {query} ».</p>
          </div>
        )}

        {state === "ready" && results.length > 0 && (
          <section className={styles.resultGroups} aria-label="Résultats de recherche">
            <p className={styles.sectionLabel}>
              {results.length} RÉSULTAT{results.length > 1 ? "S" : ""}
            </p>
            {results.map((result) => (
              <article className={styles.result} key={`${result.category}:${result.id}`}>
                <span className={styles.resultLabel}>{result.category}</span>
                <h2>{result.title}</h2>
                {result.description && <p>{result.description}</p>}
                <Link href={result.href}>Consulter le contenu →</Link>
              </article>
            ))}
          </section>
        )}
      </main>

      <PublicFooter />
    </div>
  );
}
