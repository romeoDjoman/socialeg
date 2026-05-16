/**
 * legal-importer — Lifecycle afterUpdate
 * ─────────────────────────────────────────────────────────────────────────────
 * Ce Single Type est un outil d'import visuel dans l'Admin Strapi.
 *
 * COMMENT L'UTILISER (côté gestionnaire de contenu) :
 *   1. Ouvrir "📥 Importateur de Document" dans le Content Manager.
 *   2. Coller le JSON de votre document dans le champ "importPayload".
 *   3. Cliquer sur "Sauvegarder".
 *   4. Strapi exécute l'import automatiquement et affiche le résultat
 *      dans le champ "lastImportStatus".
 *
 * FORMAT JSON ATTENDU dans importPayload :
 * {
 *   "document": {
 *     "title": "Code du Travail",
 *     "type": "CODE",                // CODE | LAW | DECREE | ARRETE | CONVENTION
 *     "officialSource": "Loi n°...",
 *     "domain_slug": "travail"       // slug du domaine (voir liste des domaines)
 *   },
 *   "nodes": [
 *     {
 *       "title": "TITRE I : ...",
 *       "levelType": "TITRE",        // LIVRE | TITRE | CHAPITRE | SECTION | PARAGRAPHE
 *       "articles": [
 *         { "number": "Article 1", "content": "Texte de l'article..." }
 *       ]
 *     }
 *   ]
 * }
 */

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Convertit une chaîne de texte brut en format Strapi "blocks" (rich text).
 * Le champ `content` des articles est de type `blocks`, pas une simple string.
 * Si la valeur est déjà un tableau de blocs, elle est retournée telle quelle.
 */
function toStrapiBlocks(content: any): any[] | null {
  if (!content) return null;
  if (Array.isArray(content)) return content;

  const paragraphs = String(content)
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  if (paragraphs.length === 0) return null;

  return paragraphs.map((para) => ({
    type: 'paragraph',
    children: [{ type: 'text', text: para.replace(/\n/g, ' ') }],
  }));
}

/**
 * Résout l'ID numérique courant d'un domaine via son slug (champ slugId).
 *
 * Pourquoi le slug et pas l'ID ?
 * Le slug est défini manuellement dans Strapi et reste stable même quand
 * SEED=true régénère toute la base à chaque redémarrage.
 *
 * @throws Error si aucun domaine ne correspond au slug fourni.
 */
async function resolveDomainBySlug(slug: string): Promise<number> {
  const results = (await strapi.entityService.findMany('api::domain.domain', {
    filters: { slugId: { $eq: slug } } as any,
    fields: ['name', 'slugId'],
    limit: 1,
  })) as any[];

  if (!results || results.length === 0) {
    // Récupère tous les slugs disponibles pour un message d'erreur utile
    const all = (await strapi.entityService.findMany('api::domain.domain', {
      fields: ['name', 'slugId'],
      limit: 100,
    })) as any[];

    const slugList =
      (all || [])
        .map((d: any) => `"${d.slugId}" (${d.name})`)
        .join(', ') || '(aucun domaine trouvé)';

    throw new Error(
      `Domaine introuvable avec le slug "${slug}".\n` +
      `Slugs disponibles : ${slugList}`
    );
  }

  return results[0].id;
}

// ─────────────────────────────────────────────────────────────────────────────
// Lifecycle
// ─────────────────────────────────────────────────────────────────────────────

export default {
  /**
   * afterUpdate — Déclenché quand l'utilisateur clique sur "Sauvegarder"
   * dans le Content Manager après avoir collé un JSON dans importPayload.
   *
   * Protection anti-boucle : si importPayload est null/vide (ce qu'on fait
   * après un import réussi), on sort immédiatement sans rien faire.
   */
  async afterUpdate(event: any) {
    const { data } = event.params;

    // ── Protection anti-boucle infinie ────────────────────────────────────────
    // Après l'import, on met importPayload à null. Le prochain afterUpdate
    // sera déclenché avec importPayload = null → on sort immédiatement.
    if (!data.importPayload) return;

    // ID de l'entrée Single Type (pour la mise à jour du statut ensuite)
    const entryId = event.result?.id ?? event.params?.where?.id;

    let statusMessage = '';
    let totalNodes = 0;
    let totalArticles = 0;

    try {
      // ── 1. Parser le JSON ────────────────────────────────────────────────────
      let payload: any;
      try {
        payload =
          typeof data.importPayload === 'string'
            ? JSON.parse(data.importPayload)
            : data.importPayload;
      } catch {
        throw new Error(
          'Le contenu du champ "importPayload" n\'est pas un JSON valide. ' +
          'Vérifiez la syntaxe (virgules, guillemets, accolades).'
        );
      }

      if (!payload?.document?.title) {
        throw new Error(
          'Le JSON doit contenir un objet "document" avec au moins un champ "title".'
        );
      }

      strapi.log.info(
        `[LegalImporter] Démarrage import : "${payload.document.title}"...`
      );

      // ── 2. Résoudre le domaine par slug ───────────────────────────────────────
      let domainId: number | null = null;
      if (payload.document.domain_slug) {
        domainId = await resolveDomainBySlug(payload.document.domain_slug);
        strapi.log.info(`[LegalImporter] Domaine résolu — ID: ${domainId}`);
      } else {
        strapi.log.warn(
          '[LegalImporter] Aucun domain_slug fourni — document créé sans domaine.'
        );
      }

      // ── 3. Créer le document juridique (Res-3 Texte de Référence) ─────────────
      const docPayload: any = {
        title: payload.document.title,
        type: payload.document.type || null,
        officialSource: payload.document.officialSource || null,
        // Publier immédiatement (draftAndPublish = true sur cette collection)
        publishedAt: new Date().toISOString(),
      };
      // entityService v4/v5 : la relation se passe en ID direct (pas en connect)
      if (domainId) docPayload.domain = domainId;

      const createdDoc = (await strapi.entityService.create(
        'api::legal-document.legal-document',
        { data: docPayload }
      )) as any;
      const documentId = createdDoc.id;

      strapi.log.info(
        `[LegalImporter] Document créé — ID: ${documentId}`
      );

      // ── 4. Traitement récursif des nœuds (Sommaires Res-4 et Articles Res-5) ──
      const nodes: any[] = payload.nodes || [];

      /**
       * Fonction récursive pour traiter un nœud, ses articles et ses enfants.
       */
      async function processNode(
        nodeData: any,
        parentId: number | null,
        docId: number,
        orderIdx: number
      ) {
        // Création du nœud de sommaire
        const createdNode = (await strapi.entityService.create(
          'api::document-node.document-node',
          {
            data: {
              title: nodeData.title,
              levelType: nodeData.levelType || null,
              orderIndex: orderIdx,
              legal_document: docId,
              parent: parentId, // Relation vers le nœud parent
              publishedAt: new Date().toISOString(),
            },
          }
        )) as any;

        const nodeId = createdNode.id;
        totalNodes++;

        strapi.log.info(
          `[LegalImporter] Nœud créé — "${nodeData.title}" (ID: ${nodeId})`
        );

        // Création des articles rattachés à ce nœud
        const articles = nodeData.articles || [];
        for (const article of articles) {
          await strapi.entityService.create(
            'api::legal-article.legal-article',
            {
              data: {
                number: article.number || null,
                title: article.title || null,
                content: toStrapiBlocks(article.content),
                legal_document: docId,
                document_node: nodeId,
                publishedAt: new Date().toISOString(),
              },
            }
          );
          totalArticles++;
        }

        // Appel récursif pour les sous-nœuds (children)
        if (nodeData.children && Array.isArray(nodeData.children)) {
          let childOrder = 1;
          for (const child of nodeData.children) {
            await processNode(child, nodeId, docId, childOrder);
            childOrder++;
          }
        }
      }

      // Lancement de la récursion sur les nœuds racines
      let topLevelOrder = 1;
      for (const node of nodes) {
        await processNode(node, null, documentId, topLevelOrder);
        topLevelOrder++;
      }

      // ── Import terminé avec succès ─────────────────────────────────────────
      const timestamp = new Date().toLocaleString('fr-FR', { timeZone: 'Africa/Abidjan' });
      statusMessage =
        `✅ SUCCÈS [${timestamp}]\n` +
        `Document : "${payload.document.title}" (ID Strapi: ${documentId})\n` +
        `Nœuds importés : ${totalNodes}\n` +
        `Articles importés : ${totalArticles}`;

      strapi.log.info(
        `[LegalImporter] ✅ Import terminé — ${totalNodes} nœuds, ${totalArticles} articles.`
      );
    } catch (err: any) {
      const timestamp = new Date().toLocaleString('fr-FR', { timeZone: 'Africa/Abidjan' });
      statusMessage =
        `❌ ERREUR [${timestamp}]\n${err.message}`;
      strapi.log.error('[LegalImporter] Erreur import :', err);
    }

    // ── 6. Mettre à jour le statut et vider importPayload ─────────────────────
    // Cette mise à jour déclenche à nouveau afterUpdate, mais le guard en tête
    // de fonction (if !importPayload) l'arrête immédiatement.
    try {
      if (entryId) {
        await strapi.entityService.update(
          'api::legal-importer.legal-importer' as any,
          entryId,
          {
            data: {
              importPayload: null,       // ← vide pour le prochain import
              lastImportStatus: statusMessage,
            },
          }
        );
      }
    } catch (updateErr: any) {
      strapi.log.error(
        '[LegalImporter] Impossible de mettre à jour le statut :',
        updateErr
      );
    }
  },
};
