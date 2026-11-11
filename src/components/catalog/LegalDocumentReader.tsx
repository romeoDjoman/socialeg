import Link from "next/link";
import type { CSSProperties } from "react";
import { PublicHeader } from "@/components/layouts/PublicHeader";
import { PublicFooter } from "@/components/layouts/PublicFooter";
import { BookmarkButton } from "./BookmarkButton";
import { formatContentDate, formatPublicationStatus } from "@/lib/content-formatters";
import type {
  LaravelDocumentNode,
  LaravelLegalArticle,
  LaravelLegalDocument,
} from "@/server/laravel/types";
import styles from "./LegalDocumentReader.module.css";

type LegalDocumentReaderProps = {
  articles: LaravelLegalArticle[];
  document: LaravelLegalDocument;
  nodes: LaravelDocumentNode[];
  searchQuery: string;
};

function articleLabel(article: LaravelLegalArticle) {
  if (article.number) {
    return /^article\b/i.test(article.number) ? article.number : `Article ${article.number}`;
  }

  return article.title ?? "Article";
}

function articleOrder(article: LaravelLegalArticle) {
  const numericPart = article.number?.match(/\d+/)?.[0];
  return numericPart ? Number(numericPart) : Number.MAX_SAFE_INTEGER;
}

function plainText(value: string) {
  return value
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function matchesQuery(article: LaravelLegalArticle, query: string) {
  const searchableText = [article.number, article.title, article.excerpt, article.content]
    .filter((value): value is string => Boolean(value))
    .map(plainText)
    .join(" ")
    .toLocaleLowerCase("fr");

  return searchableText.includes(query.toLocaleLowerCase("fr"));
}

function nodeDepth(node: LaravelDocumentNode, nodesById: Map<number, LaravelDocumentNode>) {
  let depth = 0;
  let parentId = node.parentNodeId;
  const visited = new Set<number>([node.id]);

  while (parentId && !visited.has(parentId) && depth < 6) {
    visited.add(parentId);
    depth += 1;
    parentId = nodesById.get(parentId)?.parentNodeId ?? null;
  }

  return depth;
}

function orderNodesByHierarchy(nodes: LaravelDocumentNode[]) {
  const nodesById = new Map(nodes.map((node) => [node.id, node]));
  const childrenByParentId = new Map<number | null, LaravelDocumentNode[]>();

  for (const node of nodes) {
    const parentId = node.parentNodeId && nodesById.has(node.parentNodeId) ? node.parentNodeId : null;
    const siblings = childrenByParentId.get(parentId) ?? [];
    siblings.push(node);
    childrenByParentId.set(parentId, siblings);
  }

  const sortNodes = (items: LaravelDocumentNode[]) =>
    [...items].sort((left, right) => left.orderIndex - right.orderIndex || left.id - right.id);
  const ordered: LaravelDocumentNode[] = [];
  const visited = new Set<number>();

  function visit(node: LaravelDocumentNode) {
    if (visited.has(node.id)) {
      return;
    }

    visited.add(node.id);
    ordered.push(node);

    for (const child of sortNodes(childrenByParentId.get(node.id) ?? [])) {
      visit(child);
    }
  }

  for (const root of sortNodes(childrenByParentId.get(null) ?? [])) {
    visit(root);
  }

  for (const node of sortNodes(nodes)) {
    visit(node);
  }

  return ordered;
}

export function LegalDocumentReader({ articles, document, nodes, searchQuery }: LegalDocumentReaderProps) {
  const orderedNodes = orderNodesByHierarchy(nodes);
  const nodesById = new Map(orderedNodes.map((node) => [node.id, node]));
  const visibleArticles = searchQuery ? articles.filter((article) => matchesQuery(article, searchQuery)) : articles;
  const articlesByNode = new Map<number | null, LaravelLegalArticle[]>();

  for (const article of [...visibleArticles].sort((left, right) => articleOrder(left) - articleOrder(right) || left.id - right.id)) {
    const group = articlesByNode.get(article.nodeId) ?? [];
    group.push(article);
    articlesByNode.set(article.nodeId, group);
  }

  const metadata = [
    document.type,
    formatPublicationStatus(document.status),
    document.officialSource,
    document.promulgationDate ? `Promulgué le ${formatContentDate(document.promulgationDate)}` : null,
    document.lastRevisionDate ? `Révisé le ${formatContentDate(document.lastRevisionDate)}` : null,
  ].filter((value): value is string => Boolean(value));
  const ungroupedArticles = articlesByNode.get(null) ?? [];

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh", background: "#ffffff" }}>
      <PublicHeader />

      <div className={styles.page}>
        <div style={{ padding: "1rem 0" }}>
          <Link className={styles.backLink} href="/textes">← Retour aux textes et documents</Link>
        </div>

        <main className={styles.main}>
        <article className={styles.document}>
          <header className={styles.documentHeader}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem" }}>
              <p className={styles.eyebrow}>TEXTE / DOCUMENT</p>
              <BookmarkButton resourceId={document.id} resourceType="legal_document" />
            </div>
            <h1>{document.title}</h1>
            {metadata.length ? (
              <ul className={styles.metadata}>
                {metadata.map((item) => <li key={item}>{item}</li>)}
              </ul>
            ) : null}
            {document.description ? <p className={styles.description}>{document.description}</p> : null}
            <form action={`/textes/${document.id}`} className={styles.searchForm} role="search">
              <label htmlFor="document-search">Rechercher dans ce texte</label>
              <div>
                <input defaultValue={searchQuery} id="document-search" name="q" type="search" />
                <button type="submit">Rechercher</button>
              </div>
              {searchQuery ? <a href={`/textes/${document.id}`}>Effacer la recherche</a> : null}
            </form>
          </header>

          {orderedNodes.length ? (
            <nav className={styles.outline} aria-label="Sommaire du document">
              <h2>Sommaire</h2>
              <ol>
                {orderedNodes.map((node) => (
                  <li key={node.id} style={{ "--reader-depth": nodeDepth(node, nodesById) } as CSSProperties}>
                    <a href={`#node-${node.id}`}>{node.title ?? node.levelType ?? "Section"}</a>
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}

          {ungroupedArticles.length ? <ArticleList articles={ungroupedArticles} /> : null}

          {orderedNodes.map((node) => {
            const nodeArticles = articlesByNode.get(node.id) ?? [];

            if (!nodeArticles.length) {
              return null;
            }

            return (
              <section className={styles.nodeSection} id={`node-${node.id}`} key={node.id}>
                <h2>{node.title ?? node.levelType ?? "Section"}</h2>
                <ArticleList articles={nodeArticles} />
              </section>
            );
          })}

          {searchQuery && !visibleArticles.length ? (
            <aside className={styles.notice}>
              Aucun article publié ne correspond à « {searchQuery} » dans ce texte.
            </aside>
          ) : null}

          {!articles.length ? (
            <aside className={styles.notice}>
              La structure du document est disponible dans Laravel, mais aucun article n’est publié pour le moment.
            </aside>
          ) : null}
        </article>
      </main>
    </div>

    <PublicFooter />
  </div>
);
}

function ArticleList({ articles }: { articles: LaravelLegalArticle[] }) {
  return (
    <div className={styles.articleList}>
      {articles.map((article) => {
        const content = article.content ? plainText(article.content) : null;
        const excerpt = article.excerpt ? plainText(article.excerpt) : null;

        return (
          <article className={styles.article} id={`article-${article.id}`} key={article.id}>
            <header>
              <p>{articleLabel(article)}</p>
              {article.title ? <h3>{article.title}</h3> : null}
            </header>
            {article.isLocked ? (
              <aside className={styles.lockedNotice}>
                Cet article est signalé comme à accès restreint par Laravel. Aucun parcours de paiement n’est affiché dans Socialeg Web.
              </aside>
            ) : content ? (
              <p className={styles.content}>{content}</p>
            ) : excerpt ? (
              <p className={styles.content}>{excerpt}</p>
            ) : (
              <p className={styles.missingContent}>Le contenu de cet article n’est pas disponible dans l’API.</p>
            )}
            {article.tags.length ? (
              <ul className={styles.tags} aria-label="Mots-clés">
                {article.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
            ) : null}
          </article>
        );
      })}
    </div>
  );
}
