/**
 * import_legal_document.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Script d'import d'un document juridique complet dans Strapi v4/v5.
 *
 * USAGE :
 *   node import_legal_document.js
 *
 * PRÉREQUIS :
 *   1. npm install axios  (dans ce dossier ou globalement)
 *   2. Créer une clé API Strapi : Strapi Admin > Settings > API Tokens
 *      → Type : "Full Access"
 *   3. Copier votre fichier data_import.json dans le même dossier
 *
 * FORMAT data_import.json attendu :
 * {
 *   "document": {
 *     "title": "Code du Travail",
 *     "type": "CODE",               // CODE | LAW | DECREE | ARRETE | CONVENTION
 *     "officialSource": "Loi n° ...",
 *     "domain_slug": "droit-du-travail"  // ✅ Slug du domaine (champ slugId dans Strapi)
 *                                         // Stable même si SEED=true régénère les IDs numériques
 *                                         // Trouvez les slugs avec : node import_legal_document.js --list-domains
 *   },
 *   "nodes": [
 *     {
 *       "title": "TITRE I : ...",
 *       "levelType": "TITRE",       // LIVRE | TITRE | CHAPITRE | SECTION | PARAGRAPHE
 *       "articles": [
 *         { "number": "Article 1", "content": "Texte de l'article..." },
 *         { "number": "Article 2", "content": "..." }
 *       ]
 *     }
 *   ]
 * }
 *
 * ASTUCE : Pour lister tous les domaines et leurs slugs, lancez :
 *   node import_legal_document.js --list-domains
 */

'use strict';

const fs = require('fs');
const path = require('path');
const axios = require('axios');

// ─────────────────────────────────────────────────────────────────────────────
// 🔴 CONFIGURATION — À adapter avant de lancer le script
// ─────────────────────────────────────────────────────────────────────────────
const STRAPI_URL = 'http://localhost:1337/api';
const STRAPI_TOKEN = '6393274ad3372ca5466090a57d94c8c651292094ea8671b56fcd3779b194b2eedf9cd6501154e26f6544a8de0a423b4246f10fe7d6e35a7b90611a59dcb573cd0b9bb96d859bccc8581a7723bfef8c95afe1062397ff10867d1912f3262202e07b592499d3774b08d666ac54161b002bf170da9daf1a29f61f38068d2e098318'; // Strapi Admin > Settings > API Tokens

// Chemin vers votre fichier de données (argument 1 ou par défaut)
const DATA_FILE = process.argv[2] ? path.resolve(process.argv[2]) : path.join(__dirname, '../../socialeg_data/01_droit_du_travail/decrets/travail_decret_1963_medaille-honneur.json');

// Délai en ms entre les requêtes (évite de surcharger Strapi)
const DELAY_MS = 150;

// ─────────────────────────────────────────────────────────────────────────────
// Routes REST réelles (basées sur les pluralName des schemas Strapi du projet)
// ─────────────────────────────────────────────────────────────────────────────
const ROUTE_DOMAIN  = '/domains';        // api::domain.domain  (Res-1 Domaine Juridique)
const ROUTE_DOC     = '/legal-documents'; // api::legal-document.legal-document (Res-3)
const ROUTE_NODE    = '/document-nodes';  // api::document-node.document-node   (Res-4)
const ROUTE_ARTICLE = '/legal-articles';  // api::legal-article.legal-article   (Res-5)

// ─────────────────────────────────────────────────────────────────────────────
// Instance Axios
// ─────────────────────────────────────────────────────────────────────────────
const api = axios.create({
  baseURL: STRAPI_URL,
  headers: {
    Authorization: `Bearer my-super-secret-token`,
    'Content-Type': 'application/json',
  },
});

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

/** Pause entre les requêtes */
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Convertit une chaîne de texte brut en format Strapi "blocks" (rich text).
 * Si la valeur est déjà un tableau (blocks), elle est retournée telle quelle.
 *
 * IMPORTANT : le champ "content" des articles est de type "blocks" dans Strapi,
 * pas une simple string. Cette fonction gère les deux cas.
 */
function toStrapiBlocks(content) {
  if (!content) return null;

  // Déjà au format blocks (tableau de nœuds de l'éditeur Strapi)
  if (Array.isArray(content)) return content;

  // Conversion d'une chaîne en paragraphes Strapi blocks
  // Chaque ligne vide crée un nouveau paragraphe
  const paragraphs = String(content)
    .split(/\n{2,}/) // Sépare sur double saut de ligne
    .map((para) => para.trim())
    .filter(Boolean);

  if (paragraphs.length === 0) return null;

  const blocks = [];

  for (const para of paragraphs) {
    const lines = para.split('\n').map((l) => l.trim());

    const isUnordered = (l) => l.startsWith('- ') || l.startsWith('* ');
    const isOrdered = (l) => /^\d+\.\s/.test(l);
    const isListItem = (l) => isUnordered(l) || isOrdered(l);

    const hasList = lines.some(isListItem);

    if (hasList) {
      let currentText = [];
      let currentList = [];
      let currentListFormat = 'unordered';

      for (const line of lines) {
        if (isListItem(line)) {
          if (currentText.length > 0) {
            blocks.push({
              type: 'paragraph',
              children: [{ type: 'text', text: currentText.join(' ') }],
            });
            currentText = [];
          }
          
          const format = isOrdered(line) ? 'ordered' : 'unordered';
          
          if (currentList.length > 0 && currentListFormat !== format) {
             // Different list format, flush previous
             blocks.push({
               type: 'list',
               format: currentListFormat,
               children: currentList.map((item) => ({
                 type: 'list-item',
                 children: [{ type: 'text', text: item }],
               })),
             });
             currentList = [];
          }
          
          currentListFormat = format;
          const textWithoutMarker = isOrdered(line) 
              ? line.replace(/^\d+\.\s/, '') 
              : line.substring(2);
              
          currentList.push(textWithoutMarker.trim());
        } else {
          if (currentList.length > 0) {
            blocks.push({
              type: 'list',
              format: currentListFormat,
              children: currentList.map((item) => ({
                type: 'list-item',
                children: [{ type: 'text', text: item }],
              })),
            });
            currentList = [];
          }
          currentText.push(line);
        }
      }

      if (currentText.length > 0) {
        blocks.push({
          type: 'paragraph',
          children: [{ type: 'text', text: currentText.join(' ') }],
        });
      }
      if (currentList.length > 0) {
        blocks.push({
          type: 'list',
          format: currentListFormat,
          children: currentList.map((item) => ({
            type: 'list-item',
            children: [{ type: 'text', text: item }],
          })),
        });
      }
    } else {
      blocks.push({
        type: 'paragraph',
        children: [{ type: 'text', text: lines.join(' ') }],
      });
    }
  }

  return blocks;
}

/**
 * Extrait et affiche l'erreur Strapi de manière lisible.
 */
function logStrapiError(err, context) {
  console.error(`\n❌ Erreur — ${context}`);
  if (err.response) {
    const { status, data } = err.response;
    console.error(`   HTTP ${status}`);
    if (data?.error) {
      console.error(`   Message : ${data.error.message}`);
      if (data.error.details) {
        console.error('   Détails :', JSON.stringify(data.error.details, null, 4));
      }
    } else {
      console.error('   Réponse brute :', JSON.stringify(data, null, 2));
    }
  } else {
    console.error('   ', err.message);
  }
  throw err; // Remonte l'erreur pour stopper l'import
}

/**
 * Résout dynamiquement l'ID d'un domaine par son SLUG (champ slugId dans Strapi).
 *
 * Pourquoi le slug et pas le nom ou l'ID ?
 * - L'ID numérique change à chaque redémarrage avec SEED=true.
 * - Le nom peut contenir des accents, espaces, majuscules → fragile.
 * - Le slug (slugId) est généré automatiquement par Strapi depuis le nom,
 *   il est stable, URL-safe, et unique dans la collection.
 *
 * @param {string} slug - Slug du domaine, ex: "droit-du-travail"
 * @returns {Promise<number>} L'ID numérique courant du domaine
 */
async function resolveDomainBySlug(slug) {
  console.log(`\n🔍 Recherche du domaine avec le slug "${slug}"...`);

  let response;
  try {
    response = await api.get(ROUTE_DOMAIN, {
      params: {
        // Filtre exact sur le champ slugId (UID, toujours en minuscules)
        'filters[slugId][$eq]': slug,
        'fields[0]': 'name',
        'fields[1]': 'slugId',
        'pagination[pageSize]': 5,
      },
    });
  } catch (err) {
    logStrapiError(err, `Recherche du domaine slug="${slug}"`);
  }

  const results = response.data?.data || [];

  if (results.length === 0) {
    // Slug introuvable → afficher tous les domaines dispo pour corriger
    console.error(`\n❌ Domaine introuvable : aucun domaine avec le slug "${slug}".`);
    console.error('   → Corrigez "domain_slug" dans votre data_import.json.');
    console.error('\n   Slugs disponibles dans Strapi :');
    try {
      const all = await api.get(ROUTE_DOMAIN, {
        params: { 'fields[0]': 'name', 'fields[1]': 'slugId', 'pagination[pageSize]': 100 },
      });
      const allDomains = all.data?.data || [];
      if (allDomains.length === 0) {
        console.error('   (aucun domaine trouvé — la base est peut-être vide ou non seedée)');
        console.error('   → Vérifiez que Strapi a bien démarré avec SEED=true.');
      } else {
        allDomains.forEach((d) => {
          const name  = d.attributes?.name    ?? d.name;
          const sSlug = d.attributes?.slugId  ?? d.slugId ?? '(slug manquant)';
          console.error(`   • slug: "${sSlug}"  →  "${name}"`);
        });
      }
    } catch (_) {
      console.error('   (impossible de récupérer la liste — Strapi est-il démarré ?)');
    }
    process.exit(1);
  }

  // Strapi v4 : { id, attributes: { name, slugId } } / Strapi v5 : { id, name, slugId }
  const domain = results[0];
  const resolvedId   = domain.id;
  const resolvedName = domain.attributes?.name   ?? domain.name;
  const resolvedSlug = domain.attributes?.slugId ?? domain.slugId;
  console.log(`✅ Domaine trouvé : "${resolvedName}" (slug: "${resolvedSlug}", ID courant: ${resolvedId})`);
  return resolvedId;
}

/**
 * Liste tous les domaines avec leur slug (pour renseigner domain_slug dans data_import.json).
 * Lancez avec : node import_legal_document.js --list-domains
 */
async function listDomains() {
  console.log('\n📋 Domaines disponibles dans Strapi :\n');
  console.log('   (copiez la valeur "slug" dans le champ "domain_slug" de votre data_import.json)\n');
  try {
    const response = await api.get(ROUTE_DOMAIN, {
      params: {
        'fields[0]': 'name',
        'fields[1]': 'slugId',
        'pagination[pageSize]': 100,
      },
    });
    const domains = response.data?.data || [];
    if (domains.length === 0) {
      console.log('   (aucun domaine — la base est peut-être vide ou non seedée)');
    } else {
      // Affichage en colonnes alignées
      const maxSlug = Math.max(...domains.map((d) => (d.attributes?.slugId ?? d.slugId ?? '').length));
      domains.forEach((d) => {
        const name  = d.attributes?.name   ?? d.name   ?? '?';
        const sSlug = d.attributes?.slugId ?? d.slugId ?? '(slug manquant)';
        console.log(`   slug: "${sSlug.padEnd(maxSlug)}"  →  "${name}"`);
      });
    }
  } catch (err) {
    console.error('❌ Impossible de récupérer les domaines :', err.message);
    console.error('   → Strapi est-il bien démarré sur http://localhost:1337 ?');
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Import principal
// ─────────────────────────────────────────────────────────────────────────────
async function importData() {
  // 0. Lecture du fichier JSON
  if (!fs.existsSync(DATA_FILE)) {
    console.error(`❌ Fichier introuvable : ${DATA_FILE}`);
    console.error('   → Copiez votre data_import.json dans le même dossier que ce script.');
    process.exit(1);
  }

  console.log(`📖 Lecture de ${DATA_FILE}...`);
  const raw = fs.readFileSync(DATA_FILE, 'utf-8');
  const data = JSON.parse(raw);

  // Validation minimale
  if (!data.document?.title) {
    console.error('❌ Le JSON doit avoir une clé "document" avec au moins un "title".');
    process.exit(1);
  }

  // ──────────────────────────────────────────────────────────────────────────
  // 1. Création du document principal (Res-3 Texte de Référence)
  // ──────────────────────────────────────────────────────────────────────────
  console.log(`\n🏗️  Création du document : "${data.document.title}"...`);

  // ── Résolution du domaine par slug ───────────────────────────────────────
  // Le slug (champ slugId dans Strapi) est stable même quand SEED=true
  // régénère tous les IDs numériques à chaque redémarrage.
  // → Renseignez "domain_slug" dans data_import.json (ex: "droit-du-travail").
  let domainConnect = undefined;
  const domainSlug      = data.document.domain_slug || null;
  const domainIdFallback = data.document.domain_id  || null; // rétro-compatibilité

  if (domainSlug) {
    // ✅ Méthode recommandée : lookup par slug (stable, URL-safe)
    const resolvedId = await resolveDomainBySlug(domainSlug);
    domainConnect = { connect: [{ id: resolvedId }] };
  } else if (domainIdFallback) {
    // ⚠️ Compatibilité ascendante : domain_id fourni directement
    console.warn(`⚠️  Utilisation de domain_id=${domainIdFallback} (fragile avec SEED=true, préférez domain_slug).`);
    domainConnect = { connect: [{ id: domainIdFallback }] };
  } else {
    console.warn('⚠️  Ni domain_slug ni domain_id fourni — le document sera créé sans domaine rattaché.');
  }

  let docResponse;
  try {
    docResponse = await api.post(ROUTE_DOC, {
      data: {
        title: data.document.title,
        description: data.document.description || null,
        type: data.document.type || null,
        officialSource: data.document.officialSource || null,
        promulgationDate: data.document.promulgationDate || null,
        lastRevisionDate: data.document.lastRevisionDate || null,
        status: data.document.status || null,
        domain: domainConnect,
        // Publier immédiatement (sinon reste en brouillon car draftAndPublish: true)
        publishedAt: new Date().toISOString(),
      },
    });
  } catch (err) {
    logStrapiError(err, `Création document "${data.document.title}"`);
  }

  const documentId = docResponse.data.data.id;
  console.log(`✅ Document créé — ID : ${documentId}`);

  // ──────────────────────────────────────────────────────────────────────────
  // 2. Boucle sur les nœuds de sommaire (Res-4 Sommaire / Structure)
  // ──────────────────────────────────────────────────────────────────────────
  const nodes = data.nodes || [];
  let totalArticles = 0;
  let totalNodes = 0;

  async function processNode(node, documentId, parentId = null, orderIndex = 1) {
    console.log(`\n  📁 Nœud [${orderIndex}] : "${node.title}" (${node.levelType})...`);

    await sleep(DELAY_MS);

    let nodeResponse;
    try {
      const nodeData = {
        title: node.title,
        levelType: (node.levelType === 'ROOT') ? null : (node.levelType || null),
        orderIndex: orderIndex,
        // Relation avec le document
        legal_document: { connect: [{ id: documentId }] },
        publishedAt: new Date().toISOString(),
      };
      
      // Relation de parenté
      if (parentId) {
        nodeData.parent = { connect: [{ id: parentId }] };
      }

      nodeResponse = await api.post(ROUTE_NODE, { data: nodeData });
    } catch (err) {
      logStrapiError(err, `Création nœud "${node.title}"`);
      return;
    }

    const nodeId = nodeResponse.data.data.id;
    totalNodes++;
    console.log(`  ✅ Nœud créé — ID : ${nodeId}`);

    // ────────────────────────────────────────────────────────────────────────
    // 3. Boucle sur les articles du nœud (Res-5 Contenu / Articles)
    // ────────────────────────────────────────────────────────────────────────
    const articles = node.articles || [];
    for (const article of articles) {
      console.log(`    📄 Article : "${article.number}"...`);

      await sleep(DELAY_MS);

      const contentBlocks = toStrapiBlocks(article.content);

      try {
        await api.post(ROUTE_ARTICLE, {
          data: {
            number: article.number || null,
            title: article.title || null,
            content: contentBlocks,
            // Relations
            legal_document: { connect: [{ id: documentId }] },
            document_node: { connect: [{ id: nodeId }] },
            publishedAt: new Date().toISOString(),
          },
        });
        totalArticles++;
        console.log(`    ✅ Article créé`);
      } catch (err) {
        logStrapiError(err, `Création article "${article.number}"`);
      }
    }

    // ────────────────────────────────────────────────────────────────────────
    // 4. Enfants récursifs (Sous-chapitres, sections, etc.)
    // ────────────────────────────────────────────────────────────────────────
    const children = node.children || [];
    let childOrder = 1;
    for (const child of children) {
      await processNode(child, documentId, nodeId, childOrder);
      childOrder++;
    }
  }

  // Lancement du parsing récursif
  let rootOrder = 1;
  for (const node of nodes) {
    await processNode(node, documentId, null, rootOrder);
    rootOrder++;
  }

  // ──────────────────────────────────────────────────────────────────────────
  // Récapitulatif
  // ──────────────────────────────────────────────────────────────────────────
  console.log('\n' + '═'.repeat(60));
  console.log('🎉 IMPORTATION TERMINÉE AVEC SUCCÈS !');
  console.log('═'.repeat(60));
  console.log(`   📄 Document  : "${data.document.title}" (ID: ${documentId})`);
  console.log(`   📁 Nœuds     : ${totalNodes}`);
  console.log(`   📝 Articles  : ${totalArticles}`);
  console.log('═'.repeat(60));
}

// Lancement
if (process.argv.includes('--list-domains')) {
  // Mode utilitaire : affiche tous les domaines disponibles
  listDomains().then(() => process.exit(0));
} else {
  importData().catch(() => {
    console.error('\n🛑 Import interrompu à cause d\'une erreur. Vérifiez les messages ci-dessus.');
    process.exit(1);
  });
}
