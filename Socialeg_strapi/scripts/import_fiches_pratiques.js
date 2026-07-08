'use strict';

const fs = require('fs');
const path = require('path');
const axios = require('axios');

const STRAPI_URL = 'http://localhost:1337/api';
const STRAPI_TOKEN = 'my-super-secret-token';

const DATA_DIR = path.resolve(__dirname, '../../socialeg_data/03_fiches_pratiques');

const ROUTE_DOMAIN = '/domains';
const ROUTE_RESOURCE = '/resources';

const DELAY_MS = 50;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const api = axios.create({
  baseURL: STRAPI_URL,
  headers: {
    Authorization: `Bearer ${STRAPI_TOKEN}`,
    'Content-Type': 'application/json',
  },
});

const domainCache = {};

async function getDomainIdBySlug(slug) {
  if (domainCache[slug]) return domainCache[slug];
  try {
    const response = await api.get(ROUTE_DOMAIN, {
      params: {
        'filters[slugId][$eq]': slug,
        'fields[0]': 'name',
        'fields[1]': 'slugId',
      },
    });
    const results = response.data?.data || [];
    if (results.length > 0) {
      domainCache[slug] = results[0].documentId || results[0].id;
      return domainCache[slug];
    }
  } catch (err) {
    console.error(`❌ Erreur lors de la récupération du domaine "${slug}":`, err.message);
  }
  return null;
}

// Convert markdown from JSON to Strapi blocks
function toStrapiBlocks(content) {
  if (!content) return null;
  const paragraphs = String(content).split(/\n{2,}/).map(p => p.trim()).filter(Boolean);
  const blocks = [];

  for (const para of paragraphs) {
    // Very basic parsing for lists
    const lines = para.split('\n').map(l => l.trim());
    if (lines.some(l => l.startsWith('- ') || l.startsWith('* '))) {
       const listItems = lines.filter(l => l.startsWith('- ') || l.startsWith('* ')).map(l => ({
           type: 'list-item',
           children: [{ type: 'text', text: l.replace(/^[-*]\s/, '') }]
       }));
       if (listItems.length > 0) {
         blocks.push({
             type: 'list',
             format: 'unordered',
             children: listItems
         });
       }
    } else if (para.startsWith('#')) {
       let level = 1;
       if (para.startsWith('######')) level = 6;
       else if (para.startsWith('#####')) level = 5;
       else if (para.startsWith('####')) level = 4;
       else if (para.startsWith('###')) level = 3;
       else if (para.startsWith('##')) level = 2;
       blocks.push({
           type: 'heading',
           level: level,
           children: [{ type: 'text', text: para.replace(/^#+\s/, '') }]
       });
    } else {
       blocks.push({
           type: 'paragraph',
           children: [{ type: 'text', text: para }]
       });
    }
  }
  return blocks;
}

async function cleanOldEntries() {
  console.log('🧹 Nettoyage des anciennes fiches pratiques...');
  try {
    const response = await api.get(ROUTE_RESOURCE + '?pagination[limit]=1000');
    const resources = response.data?.data || [];
    let count = 0;
    for (const res of resources) {
        // Supprimer ce qui n'est pas Modèles ou Simulateurs (donc les anciennes Fiches Pratiques)
        if (res.type !== 'Modèles & Contrats' && res.type !== 'Simulateurs') {
            await api.delete(`${ROUTE_RESOURCE}/${res.documentId || res.id}`);
            count++;
            await sleep(DELAY_MS);
        }
    }
    console.log(`✅ ${count} anciennes fiches supprimées.`);
  } catch (err) {
    console.error('Erreur lors du nettoyage:', err.message);
  }
}

async function processDirectory(dir) {
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch (e) {
    return;
  }

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    
    if (entry.isDirectory()) {
      await processDirectory(fullPath);
    } 
    else if (entry.isFile() && entry.name.endsWith('.json')) {
      console.log(`\n📄 Traitement de: ${entry.name}`);
      try {
        const rawData = fs.readFileSync(fullPath, 'utf8');
        const jsonObj = JSON.parse(rawData);

        let domainId = null;
        if (jsonObj.domain_slug) {
           domainId = await getDomainIdBySlug(jsonObj.domain_slug);
        }

        const blocks = toStrapiBlocks(jsonObj.content);
        
        const payload = {
          data: {
            title: jsonObj.title,
            description: jsonObj.description,
            type: "Fiche d'Expert",
            accessType: jsonObj.accessType.toLowerCase(),
            content: blocks,
            author: jsonObj.author,
            publishedAt: new Date().toISOString()
          }
        };

        if (domainId) {
          payload.data.domain = domainId;
        }

        await api.post(ROUTE_RESOURCE, payload);
        console.log(`✅ Créé avec succès: "${jsonObj.title}"`);
        await sleep(DELAY_MS);
      } catch (err) {
         console.error(`❌ Erreur sur ${entry.name}:`, err.message);
         if (err.response) {
            console.error('Détails:', JSON.stringify(err.response.data?.error, null, 2));
         }
      }
    }
  }
}

async function run() {
  await cleanOldEntries();
  console.log('🚀 Démarrage de l\'import...');
  await processDirectory(DATA_DIR);
  console.log('\n🎉 IMPORTATION TERMINÉE !');
}

run();
