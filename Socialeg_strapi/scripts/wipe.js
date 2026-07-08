require('dotenv').config({ path: '../.env' });

const STRAPI_URL = 'http://127.0.0.1:1337';
const API_TOKEN = process.env.STRAPI_API_TOKEN;

async function api(path, method = 'GET') {
  const res = await fetch(STRAPI_URL + '/api' + path, {
    method,
    headers: {
      Authorization: `Bearer ${API_TOKEN}`,
      'Content-Type': 'application/json',
    },
  });
  return res.json();
}

async function wipe() {
  try {
    const res = await api('/legal-documents');
    if (res.data) {
      for (const doc of res.data) {
        console.log('Deleting doc', doc.documentId);
        await api(`/legal-documents/${doc.documentId}`, 'DELETE');
      }
    }
    
    // Also delete document-nodes
    let nodesRes = await api('/document-nodes?pagination[pageSize]=100');
    while (nodesRes.data && nodesRes.data.length > 0) {
      for (const node of nodesRes.data) {
        console.log('Deleting node', node.documentId);
        await api(`/document-nodes/${node.documentId}`, 'DELETE');
      }
      nodesRes = await api('/document-nodes?pagination[pageSize]=100');
    }
    
    // Also delete legal-articles
    let articlesRes = await api('/legal-articles?pagination[pageSize]=100');
    while (articlesRes.data && articlesRes.data.length > 0) {
      for (const art of articlesRes.data) {
        console.log('Deleting article', art.documentId);
        await api(`/legal-articles/${art.documentId}`, 'DELETE');
      }
      articlesRes = await api('/legal-articles?pagination[pageSize]=100');
    }
    
    console.log('Wipe complete');
  } catch(e) {
    console.error(e);
  }
}

wipe();
