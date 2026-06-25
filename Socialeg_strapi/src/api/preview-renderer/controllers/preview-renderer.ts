import { factories } from '@strapi/strapi';

/**
 * preview-renderer — Controller
 * ─────────────────────────────────────────────────────────────────────────────
 * Génère des pages HTML de prévisualisation pour chaque type de contenu
 * juridique. Rendu directement dans l'iframe de l'Admin Strapi.
 */

// ─────────────────────────────────────────────────────────────────────────────
// Template HTML de base (styles partagés entre toutes les pages)
// ─────────────────────────────────────────────────────────────────────────────
function baseHtml(title: string, body: string, breadcrumb = ''): string {
  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escHtml(title)} — Aperçu Socialeg</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Georgia', 'Times New Roman', serif;
      background: #f8f6f0;
      color: #2c2c2c;
      padding: 0;
    }
    /* ── Barre de statut preview ─────────────────────────────────────── */
    .preview-bar {
      background: #4A342E;
      color: #fff;
      font-family: system-ui, sans-serif;
      font-size: 12px;
      padding: 6px 20px;
      display: flex;
      align-items: center;
      gap: 10px;
      letter-spacing: 0.5px;
    }
    .preview-bar .badge {
      background: #ff9800;
      color: #000;
      font-weight: 700;
      border-radius: 3px;
      padding: 2px 7px;
      font-size: 10px;
      text-transform: uppercase;
    }
    .preview-bar .breadcrumb {
      opacity: 0.8;
      margin-left: auto;
      font-size: 11px;
    }
    /* ── Contenu principal ────────────────────────────────────────────── */
    .container {
      max-width: 860px;
      margin: 0 auto;
      padding: 40px 24px 80px;
    }
    .doc-header {
      border-left: 4px solid #4A342E;
      padding-left: 16px;
      margin-bottom: 36px;
    }
    .type-badge {
      display: inline-block;
      background: #4A342E;
      color: #fff;
      font-family: system-ui, sans-serif;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 1px;
      padding: 3px 10px;
      border-radius: 3px;
      margin-bottom: 10px;
      text-transform: uppercase;
    }
    h1 {
      font-size: 1.8rem;
      font-weight: 700;
      color: #2c1810;
      line-height: 1.3;
      margin-bottom: 8px;
    }
    .meta {
      font-family: system-ui, sans-serif;
      font-size: 13px;
      color: #666;
      margin-top: 6px;
    }
    .meta span { margin-right: 16px; }
    /* ── Nœuds / sommaire ────────────────────────────────────────────── */
    .node {
      margin-bottom: 32px;
    }
    .node-header {
      display: flex;
      align-items: baseline;
      gap: 10px;
      padding: 10px 0;
      border-bottom: 2px solid #e5ded5;
      margin-bottom: 16px;
    }
    .level-badge {
      font-family: system-ui, sans-serif;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 1px;
      padding: 2px 8px;
      border-radius: 2px;
      text-transform: uppercase;
      background: #e5ded5;
      color: #4A342E;
      flex-shrink: 0;
    }
    .node-title {
      font-size: 1rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: #2c1810;
    }
    /* ── Articles ────────────────────────────────────────────────────── */
    .article {
      margin-bottom: 20px;
      padding: 16px 0;
      border-bottom: 1px solid #ede8e0;
    }
    .article:last-child { border-bottom: none; }
    .article-number {
      font-family: system-ui, sans-serif;
      font-size: 12px;
      font-weight: 700;
      color: #4A342E;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 6px;
    }
    .article-title {
      font-size: 0.95rem;
      font-weight: 600;
      color: #2c1810;
      margin-bottom: 8px;
    }
    .article-content {
      font-size: 0.9rem;
      line-height: 1.75;
      color: #444;
      text-align: justify;
    }
    /* ── Vue single (Domaine, Nœud, Article seul) ────────────────────── */
    .single-card {
      background: #fff;
      border: 1px solid #e5ded5;
      border-radius: 8px;
      padding: 28px 32px;
      margin-bottom: 20px;
    }
    .field-label {
      font-family: system-ui, sans-serif;
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: #999;
      margin-bottom: 4px;
      margin-top: 16px;
    }
    .field-value {
      font-size: 0.95rem;
      color: #2c2c2c;
      line-height: 1.6;
    }
    .admin-title-box {
      background: #fffde7;
      border: 1px dashed #f0c040;
      border-radius: 6px;
      padding: 10px 14px;
      margin: 16px 0 0;
      font-family: monospace;
      font-size: 13px;
      color: #5d4037;
    }
    .admin-title-box::before {
      content: '🏷️ adminTitle : ';
      font-weight: bold;
    }
    /* ── État vide ────────────────────────────────────────────────────── */
    .empty {
      text-align: center;
      padding: 60px 20px;
      color: #999;
      font-family: system-ui, sans-serif;
    }
    .empty svg { margin-bottom: 16px; }
    .stats {
      font-family: system-ui, sans-serif;
      font-size: 13px;
      color: #888;
      margin-bottom: 24px;
      display: flex;
      gap: 20px;
    }
    .stats span::before { margin-right: 4px; }
  </style>
</head>
<body>
  <div class="preview-bar">
    <span class="badge">Aperçu Admin</span>
    <span>Socialeg — Interface de prévisualisation interne</span>
    <span class="breadcrumb">${breadcrumb}</span>
  </div>
  <div class="container">
    ${body}
  </div>
</body>
</html>`;
}

/** Échappement HTML minimal */
function escHtml(s: any): string {
  if (s == null) return '';
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Extrait le texte brut depuis les Strapi Blocks */
function blocksToText(blocks: any[]): string {
  if (!blocks || !Array.isArray(blocks)) return '';
  return blocks
    .map((block) => {
      if (!block.children) return '';
      return block.children.map((c: any) => c.text || '').join('');
    })
    .join('\n\n');
}

// ─────────────────────────────────────────────────────────────────────────────
// Controller
// ─────────────────────────────────────────────────────────────────────────────
export default factories.createCoreController('api::preview-renderer.preview-renderer' as any, ({ strapi }) => ({
  /**
   * GET /preview/legal-document/:documentId
   * Affiche le document juridique complet avec ses nœuds et articles.
   */
  async renderLegalDocument(ctx: any) {
    const { documentId } = ctx.params;

    // Strapi v5 utilise documentId (string), v4 utilise id (number)
    let doc: any = null;
    try {
      // Essai v5 (documentId = string uid)
      const results = await strapi.entityService.findMany(
        'api::legal-document.legal-document',
        {
          filters: { documentId: { $eq: documentId } } as any,
          populate: {
            domain: { fields: ['name', 'slugId'] },
            document_nodes: {
              populate: { legal_articles: { fields: ['number', 'title', 'content'] } },
              fields: ['title', 'levelType', 'orderIndex'],
              sort: ['orderIndex:asc'],
            },
          },
          limit: 1,
        }
      ) as any[];
      doc = results?.[0] ?? null;

      // Fallback v4 : l'ID est numérique
      if (!doc && !isNaN(Number(documentId))) {
        doc = await strapi.entityService.findOne(
          'api::legal-document.legal-document',
          Number(documentId),
          {
            populate: {
              domain: { fields: ['name', 'slugId'] },
              document_nodes: {
                populate: { legal_articles: { fields: ['number', 'title', 'content'] } },
                fields: ['title', 'levelType', 'orderIndex'],
                sort: ['orderIndex:asc'],
              },
            },
          }
        ) as any;
      }
    } catch (e) {
      strapi.log.error('[PreviewRenderer] Erreur findOne legal-document:', e);
    }

    if (!doc) {
      ctx.type = 'html';
      ctx.body = baseHtml('Document introuvable', `
        <div class="empty">
          <p style="font-size:2rem">📄</p>
          <p>Document introuvable (ID: ${escHtml(documentId)})</p>
        </div>
      `);
      return;
    }

    const nodes: any[] = doc.document_nodes ?? [];
    const totalArticles = nodes.reduce(
      (acc: number, n: any) => acc + (n.legal_articles?.length ?? 0), 0
    );

    const nodesHtml = nodes.length === 0
      ? '<p style="color:#999;font-style:italic">Aucun nœud de sommaire pour ce document.</p>'
      : nodes.map((node: any) => {
          const articles: any[] = node.legal_articles ?? [];
          const articlesHtml = articles.length === 0
            ? '<p style="color:#bbb;font-size:0.85rem;padding-left:8px">Aucun article dans ce nœud.</p>'
            : articles.map((a: any) => `
              <div class="article">
                <div class="article-number">${escHtml(a.number)}</div>
                ${a.title ? `<div class="article-title">${escHtml(a.title)}</div>` : ''}
                <div class="article-content">${escHtml(blocksToText(a.content))}</div>
              </div>`).join('');

          return `
          <div class="node">
            <div class="node-header">
              <span class="level-badge">${escHtml(node.levelType ?? '?')}</span>
              <span class="node-title">${escHtml(node.title)}</span>
            </div>
            ${articlesHtml}
          </div>`;
        }).join('');

    const domainName = doc.domain?.name ?? '—';
    const body = `
      <div class="doc-header">
        <div class="type-badge">${escHtml(doc.type ?? 'DOCUMENT')}</div>
        <h1>${escHtml(doc.title)}</h1>
        <div class="meta">
          <span>📂 ${escHtml(domainName)}</span>
          ${doc.officialSource ? `<span>📜 ${escHtml(doc.officialSource)}</span>` : ''}
          ${doc.promulgationDate ? `<span>📅 ${escHtml(doc.promulgationDate)}</span>` : ''}
        </div>
        ${doc.adminTitle ? `<div class="admin-title-box">${escHtml(doc.adminTitle)}</div>` : ''}
      </div>
      <div class="stats">
        <span>📁 ${nodes.length} nœud(s)</span>
        <span>📝 ${totalArticles} article(s)</span>
      </div>
      ${nodesHtml}`;

    ctx.type = 'html';
    ctx.body = baseHtml(doc.title, body, `Res-3 › ${escHtml(domainName)}`);
  },

  /**
   * GET /preview/domain/:documentId
   * Affiche un domaine juridique et sa liste de documents.
   */
  async renderDomain(ctx: any) {
    const { documentId } = ctx.params;
    let doc: any = null;

    try {
      const results = await strapi.entityService.findMany('api::domain.domain', {
        filters: { documentId: { $eq: documentId } } as any,
        populate: { legal_documents: { fields: ['title', 'type', 'adminTitle'] } },
        limit: 1,
      }) as any[];
      doc = results?.[0] ?? null;

      if (!doc && !isNaN(Number(documentId))) {
        doc = await strapi.entityService.findOne('api::domain.domain', Number(documentId), {
          populate: { legal_documents: { fields: ['title', 'type', 'adminTitle'] } },
        }) as any;
      }
    } catch (e) { /* skip */ }

    if (!doc) {
      ctx.type = 'html';
      ctx.body = baseHtml('Domaine introuvable', `<div class="empty"><p>Domaine ID ${escHtml(documentId)} introuvable.</p></div>`);
      return;
    }

    const docs: any[] = doc.legal_documents ?? [];
    const docsHtml = docs.length === 0
      ? '<p style="color:#999;font-style:italic">Aucun document dans ce domaine.</p>'
      : docs.map((d: any) => `
        <div class="article">
          <div class="article-number">${escHtml(d.type ?? 'DOCUMENT')}</div>
          <div class="article-title">${escHtml(d.title)}</div>
          ${d.adminTitle ? `<div class="admin-title-box">${escHtml(d.adminTitle)}</div>` : ''}
        </div>`).join('');

    ctx.type = 'html';
    ctx.body = baseHtml(doc.name, `
      <div class="doc-header">
        <div class="type-badge">Res-1 · Domaine Juridique</div>
        <h1>${escHtml(doc.name)}</h1>
        ${doc.description ? `<p class="meta">${escHtml(doc.description)}</p>` : ''}
        ${doc.adminTitle ? `<div class="admin-title-box">${escHtml(doc.adminTitle)}</div>` : ''}
      </div>
      <div class="stats"><span>📄 ${docs.length} document(s) rattaché(s)</span></div>
      ${docsHtml}
    `, `Res-1 › ${escHtml(doc.name)}`);
  },

  /**
   * GET /preview/document-node/:documentId
   * Affiche un nœud de sommaire et ses articles.
   */
  async renderDocumentNode(ctx: any) {
    const { documentId } = ctx.params;
    let doc: any = null;

    try {
      const results = await strapi.entityService.findMany('api::document-node.document-node', {
        filters: { documentId: { $eq: documentId } } as any,
        populate: {
          legal_document: { fields: ['title'] },
          legal_articles: { fields: ['number', 'title', 'content'] },
        },
        limit: 1,
      }) as any[];
      doc = results?.[0] ?? null;

      if (!doc && !isNaN(Number(documentId))) {
        doc = await strapi.entityService.findOne('api::document-node.document-node', Number(documentId), {
          populate: {
            legal_document: { fields: ['title'] },
            legal_articles: { fields: ['number', 'title', 'content'] },
          },
        }) as any;
      }
    } catch (e) { /* skip */ }

    if (!doc) {
      ctx.type = 'html';
      ctx.body = baseHtml('Nœud introuvable', `<div class="empty"><p>Nœud ID ${escHtml(documentId)} introuvable.</p></div>`);
      return;
    }

    const articles: any[] = doc.legal_articles ?? [];
    const articlesHtml = articles.map((a: any) => `
      <div class="article">
        <div class="article-number">${escHtml(a.number)}</div>
        ${a.title ? `<div class="article-title">${escHtml(a.title)}</div>` : ''}
        <div class="article-content">${escHtml(blocksToText(a.content))}</div>
      </div>`).join('') || '<p style="color:#999;font-style:italic">Aucun article dans ce nœud.</p>';

    ctx.type = 'html';
    ctx.body = baseHtml(doc.title, `
      <div class="doc-header">
        <div class="type-badge">Res-4 · ${escHtml(doc.levelType ?? 'Nœud')}</div>
        <h1>${escHtml(doc.title)}</h1>
        <div class="meta"><span>📄 ${escHtml(doc.legal_document?.title ?? '—')}</span></div>
        ${doc.adminTitle ? `<div class="admin-title-box">${escHtml(doc.adminTitle)}</div>` : ''}
      </div>
      <div class="stats"><span>📝 ${articles.length} article(s)</span></div>
      ${articlesHtml}
    `, `Res-4 › ${escHtml(doc.legal_document?.title ?? '')}`);
  },

  /**
   * GET /preview/legal-article/:documentId
   * Affiche un article juridique seul.
   */
  async renderLegalArticle(ctx: any) {
    const { documentId } = ctx.params;
    let doc: any = null;

    try {
      const results = await strapi.entityService.findMany('api::legal-article.legal-article', {
        filters: { documentId: { $eq: documentId } } as any,
        populate: {
          legal_document: { fields: ['title'] },
          document_node: { fields: ['title', 'levelType'] },
        },
        limit: 1,
      }) as any[];
      doc = results?.[0] ?? null;

      if (!doc && !isNaN(Number(documentId))) {
        doc = await strapi.entityService.findOne('api::legal-article.legal-article', Number(documentId), {
          populate: {
            legal_document: { fields: ['title'] },
            document_node: { fields: ['title', 'levelType'] },
          },
        }) as any;
      }
    } catch (e) { /* skip */ }

    if (!doc) {
      ctx.type = 'html';
      ctx.body = baseHtml('Article introuvable', `<div class="empty"><p>Article ID ${escHtml(documentId)} introuvable.</p></div>`);
      return;
    }

    ctx.type = 'html';
    ctx.body = baseHtml(`${doc.number ?? 'Article'}`, `
      <div class="doc-header">
        <div class="type-badge">Res-5 · Article</div>
        <h1>${escHtml(doc.number ?? 'Sans numéro')}</h1>
        ${doc.title ? `<div style="font-size:1.1rem;font-weight:600;margin-top:4px">${escHtml(doc.title)}</div>` : ''}
        <div class="meta">
          <span>📄 ${escHtml(doc.legal_document?.title ?? '—')}</span>
          ${doc.document_node ? `<span>📁 ${escHtml(doc.document_node.levelType)} · ${escHtml(doc.document_node.title)}</span>` : ''}
        </div>
        ${doc.adminTitle ? `<div class="admin-title-box">${escHtml(doc.adminTitle)}</div>` : ''}
      </div>
      <div class="single-card">
        <div class="field-label">Contenu</div>
        <div class="field-value" style="text-align:justify;line-height:1.9">
          ${escHtml(blocksToText(doc.content)) || '<span style="color:#bbb;font-style:italic">Aucun contenu.</span>'}
        </div>
      </div>
    `, `Res-5 › ${escHtml(doc.legal_document?.title ?? '')}`);
  },
}));
