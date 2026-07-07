'use strict';

const fs = require('fs');
const path = require('path');
const axios = require('axios');
const FormData = require('form-data');

const STRAPI_URL = 'http://localhost:1337/api';
const STRAPI_UPLOAD_URL = 'http://localhost:1337/api/upload';
// Using the same token from import_legal_document.js
const STRAPI_TOKEN = 'my-super-secret-token';

const ROUTE_DOMAIN = '/domains';
const ROUTE_ACTU = '/news'; // Endpoint pour les actualités

const DATA_FILE = path.join(__dirname, 'data_news.json');
const DELAY_MS = 200;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const api = axios.create({
  baseURL: STRAPI_URL,
  headers: {
    Authorization: `Bearer ${STRAPI_TOKEN}`,
  },
});

const domainCache = {};

async function getDomainIdBySlug(slug) {
  if (domainCache[slug]) return domainCache[slug];
  try {
    const response = await api.get(ROUTE_DOMAIN, {
      params: {
        'filters[slugId][$eq]': slug,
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

function toStrapiBlocks(content) {
  if (!content) return null;
  const paragraphs = String(content).split(/\n{2,}/).map(p => p.trim()).filter(Boolean);
  const blocks = [];

  for (const para of paragraphs) {
    const lines = para.split('\n').map(l => l.trim());
    
    // Check if paragraph is a list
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
    } else {
       // Regular paragraph
       blocks.push({
           type: 'paragraph',
           children: [{ type: 'text', text: para }]
       });
    }
  }
  return blocks;
}

/**
 * Download a real image from a URL and upload it to Strapi
 */
async function uploadRealImageFromUrl(imageUrl, title) {
  if (!imageUrl) return null;
  
  try {
    console.log(`⏳ Téléchargement de l'image source pour "${title}"...`);
    const imageRes = await axios.get(imageUrl, { responseType: 'arraybuffer' });
    const buffer = Buffer.from(imageRes.data, 'binary');

    // Create a safe filename from the title
    const safeTitle = title.replace(/[^a-z0-9]/gi, '_').toLowerCase().substring(0, 40);
    const filename = `img_${safeTitle}_${Date.now()}.jpg`;

    const formData = new FormData();
    // contentType is generic here, relying on extension and buffer
    formData.append('files', buffer, { filename: filename, contentType: 'image/jpeg' });

    console.log(`⏳ Upload de l'image vers Strapi...`);
    const uploadRes = await axios.post(STRAPI_UPLOAD_URL, formData, {
      headers: {
        ...formData.getHeaders(),
        Authorization: `Bearer ${STRAPI_TOKEN}`,
      },
    });

    if (uploadRes.data && uploadRes.data.length > 0) {
      console.log(`✅ Image uploadée avec succès (ID: ${uploadRes.data[0].id})`);
      return uploadRes.data[0].id;
    }
  } catch (err) {
    console.error(`❌ Erreur lors de l'upload de l'image pour "${title}":`, err.response?.data || err.message);
    console.error(`⚠️ L'actualité sera importée sans image.`);
  }
  return null;
}

async function run() {
  console.log('🚀 Démarrage de l\'import des actualités...');
  
  if (!fs.existsSync(DATA_FILE)) {
    console.error(`❌ Fichier introuvable: ${DATA_FILE}`);
    return;
  }
  
  const rawData = fs.readFileSync(DATA_FILE, 'utf8');
  let newsList = [];
  try {
    newsList = JSON.parse(rawData);
  } catch(e) {
    console.error('❌ Erreur de parsing JSON', e.message);
    return;
  }

  for (const actu of newsList) {
    console.log(`\n📄 Importation de l'actualité : ${actu.title}`);
    try {
      // Domain is removed as it's not in the news schema

      // 2. Upload Image
      const imageId = await uploadRealImageFromUrl(actu.sourceImageUrl, actu.title);

      // 3. Convert Content
      const contentBlocks = toStrapiBlocks(actu.content);

      // 4. Construct Payload
      const payload = {
        data: {
          title: actu.title,
          excerpt: actu.excerpt,
          content: contentBlocks,
          category: actu.category,
          publishDate: actu.publishDate,
          publishedAt: new Date().toISOString()
        }
      };

      if (imageId) {
        // Relation d'image directe (Strapi Media field)
        payload.data.imageUrl = imageId;
      }



      // 5. Publish to Strapi
      await api.post(ROUTE_ACTU, payload);
      console.log(`✅ Actualité créée avec succès: "${actu.title}"`);
      await sleep(DELAY_MS);

    } catch (err) {
      console.error(`❌ Erreur lors de l'import de "${actu.title}":`, err.message);
      if (err.response && err.response.data) {
        console.error('Détails:', JSON.stringify(err.response.data, null, 2));
      }
    }
  }
  console.log('\n🎉 IMPORTATION TERMINÉE !');
}

run();
