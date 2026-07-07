'use strict';

const axios = require('axios');

const STRAPI_URL = 'http://localhost:1337/api';
const STRAPI_TOKEN = 'my-super-secret-token';
const ROUTE_DOMAIN = '/domains';

const api = axios.create({
  baseURL: STRAPI_URL,
  headers: {
    Authorization: `Bearer ${STRAPI_TOKEN}`,
    'Content-Type': 'application/json',
  },
});

async function listDomains() {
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
      console.log('Aucun domaine disponible dans Strapi.');
    } else {
      console.log('Domaines dans Strapi:');
      domains.forEach(d => {
        console.log(`- name: "${d.attributes?.name ?? d.name}", slugId: "${d.attributes?.slugId ?? d.slugId}"`);
      });
    }
  } catch (e) {
    console.error('Erreur:', e.message);
  }
}

listDomains();
