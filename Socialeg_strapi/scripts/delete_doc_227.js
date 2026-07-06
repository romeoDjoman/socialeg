require('dotenv').config({ path: '../.env' });

const STRAPI_URL = 'http://127.0.0.1:1337';
const API_TOKEN = 'my-super-secret-token';

async function api(path, method = 'GET') {
  const res = await fetch(STRAPI_URL + '/api' + path, {
    method,
    headers: {
      Authorization: `Bearer ${API_TOKEN}`,
      'Content-Type': 'application/json',
    },
  });
  if (method !== 'DELETE') {
    return res.json();
  }
}

async function run() {
  try {
    const docId = 231; // The older duplicate

    // 1. Delete associated articles
    let articlesRes = await api(`/legal-articles?filters[legal_document][id][$eq]=${docId}&pagination[pageSize]=100`);
    while (articlesRes && articlesRes.data && articlesRes.data.length > 0) {
      for (const art of articlesRes.data) {
        console.log('Deleting article', art.documentId);
        await api(`/legal-articles/${art.documentId}`, 'DELETE');
      }
      articlesRes = await api(`/legal-articles?filters[legal_document][id][$eq]=${docId}&pagination[pageSize]=100`);
    }

    // 2. Delete associated nodes
    let nodesRes = await api(`/document-nodes?filters[legal_document][id][$eq]=${docId}&pagination[pageSize]=100`);
    while (nodesRes && nodesRes.data && nodesRes.data.length > 0) {
      for (const node of nodesRes.data) {
        console.log('Deleting node', node.documentId);
        await api(`/document-nodes/${node.documentId}`, 'DELETE');
      }
      nodesRes = await api(`/document-nodes?filters[legal_document][id][$eq]=${docId}&pagination[pageSize]=100`);
    }

    // 3. Delete the document itself
    const docs = await api('/legal-documents');
    console.log("docs response:", JSON.stringify(docs));
    const oldDoc = docs.data.find(d => d.id === docId);
    if (oldDoc) {
      console.log('Deleting doc', oldDoc.documentId);
      await api(`/legal-documents/${oldDoc.documentId}`, 'DELETE');
    }
    
    console.log('Delete complete');
  } catch(e) {
    console.error(e);
  }
}

run();
