import Link from "next/link";
import { PublicHeader } from "@/components/layouts/PublicHeader";
import { PublicFooter } from "@/components/layouts/PublicFooter";
import styles from "./ContentDetail.module.css";

type ContentDetailProps = {
  attribution?: {
    name: string;
    role: string;
  } | null;
  backHref: string;
  backLabel: string;
  body: string | null;
  disclaimer?: string;
  eyebrow: string;
  locked?: boolean;
  metadata: string[];
  summary?: string | null;
  title: string;
};

function normalizeComparableText(value: string) {
  return value.replace(/\s+/g, " ").trim().toLocaleLowerCase("fr");
}

function contentToParagraphs(content: string, title: string, summary?: string | null) {
  const paragraphs = content
    .replace(/<br\s*\/?>(\r?\n)?/gi, "\n")
    .replace(/<\/(?:p|div|li|h[1-6]|blockquote)>/gi, "\n\n")
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  if (normalizeComparableText(paragraphs[0] ?? "") === normalizeComparableText(title)) {
    paragraphs.shift();
  }

  if (summary && normalizeComparableText(paragraphs[0] ?? "") === normalizeComparableText(summary)) {
    paragraphs.shift();
  }

  return paragraphs;
}

export function ContentDetail({
  attribution,
  backHref,
  backLabel,
  body,
  disclaimer,
  eyebrow,
  locked = false,
  metadata,
  summary,
  title,
}: ContentDetailProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh", background: "#ffffff" }}>
      <PublicHeader />

      <div className={styles.page}>
        <div style={{ padding: "1rem 0" }}>
          <Link className={styles.backLink} href={backHref}>← {backLabel}</Link>
        </div>
        <main className={styles.main}>
        <article className={styles.article}>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h1>{title}</h1>
          {metadata.length ? (
            <ul className={styles.metadata}>
              {metadata.map((item) => <li key={item}>{item}</li>)}
            </ul>
          ) : null}
          {attribution ? (
            <div className={styles.attribution}>
              <span className={styles.attributionMarker} aria-hidden="true">S</span>
              <div>
                <p className={styles.attributionName}>{attribution.name}</p>
                <p className={styles.attributionRole}>{attribution.role}</p>
              </div>
            </div>
          ) : null}
          {summary ? <p className={styles.summary}>{summary}</p> : null}
          {locked ? (
            <aside className={styles.notice}>
              Cet élément est signalé comme à accès restreint par Laravel. Aucun parcours de paiement n’est affiché dans Socialeg Web.
            </aside>
          ) : body ? (
            <div className={styles.body}>
              {contentToParagraphs(body, title, summary).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          ) : (
            <aside className={styles.notice}>
              Le contenu détaillé n’est pas disponible dans l’API pour cet élément. Les sources et statuts affichés proviennent du référentiel Laravel.
            </aside>
          )}
          {disclaimer ? <aside className={styles.disclaimer}>{disclaimer}</aside> : null}
        </article>
      </main>
    </div>

    <PublicFooter />
  </div>
);
}
