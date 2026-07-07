'use strict';

const axios = require('axios');

const STRAPI_URL = 'http://localhost:1337/api';
const STRAPI_TOKEN = 'my-super-secret-token';
const ROUTE_RESOURCE = '/resources';

const api = axios.create({
  baseURL: STRAPI_URL,
  headers: {
    Authorization: `Bearer ${STRAPI_TOKEN}`,
    'Content-Type': 'application/json',
  },
});

async function run() {
  try {
    console.log('🔍 Recherche de toutes les Fiches Pratiques...');
    let page = 1;
    let hasMore = true;
    let totalDeleted = 0;

    while (hasMore) {
      const response = await api.get(ROUTE_RESOURCE, {
        params: {
          'pagination[page]': page,
          'pagination[pageSize]': 100,
        },
      });

      const resources = response.data?.data || [];
      if (resources.length === 0) {
        hasMore = false;
        break;
      }

      for (const res of resources) {
        // Supprimer toutes les ressources, ou seulement celles de type Fiches Pratiques
        const type = res.attributes?.type ?? res.type;
        if (type === 'Fiches Pratiques') {
          console.log(`🗑️ Suppression de la fiche: "${res.attributes?.title ?? res.title}" (ID: ${res.documentId})`);
          await api.delete(`${ROUTE_RESOURCE}/${res.documentId}`);
          totalDeleted++;
        }
      }

      // Strapi pagination
      const meta = response.data?.meta?.pagination;
      if (meta && page < meta.pageCount) {
        page++;
      } else {
        hasMore = false;
      }
    }

    console.log(`\n✅ Nettoyage terminé ! ${totalDeleted} fiches supprimées.`);
  } catch (err) {
    console.error('❌ Erreur:', err.message);
    if (err.response) {
      console.error(JSON.stringify(err.response.data, null, 2));
    }
  }
}

run();
