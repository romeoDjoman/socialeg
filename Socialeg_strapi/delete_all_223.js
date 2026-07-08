const axios = require('axios');

const STRAPI_URL = 'http://127.0.0.1:1337/api';
const TOKEN = "my-super-secret-token";
const api = axios.create({
  baseURL: STRAPI_URL,
  headers: { Authorization: `Bearer ${TOKEN}` }
});

async function run() {
  const docIdString = 'k828vd952rpnfmt3ryjudw1n'; // documentId from previous logs
  
  console.log("Fetching articles...");
  let articlesRes;
  try {
    articlesRes = await api.get(`/legal-articles?filters[legal_document][documentId][$eq]=${docIdString}&pagination[pageSize]=1000`);
    const articles = articlesRes.data.data;
    console.log(`Found ${articles.length} articles to delete.`);
    for (const a of articles) {
      await api.delete(`/legal-articles/${a.documentId}`);
    }
  } catch(e) { console.error("Error deleting articles"); }
  
  console.log("Fetching nodes...");
  let nodesRes;
  try {
    nodesRes = await api.get(`/document-nodes?filters[legal_document][documentId][$eq]=${docIdString}&pagination[pageSize]=1000`);
    const nodes = nodesRes.data.data;
    console.log(`Found ${nodes.length} nodes to delete.`);
    for (const n of nodes) {
      await api.delete(`/document-nodes/${n.documentId}`);
    }
  } catch(e) { console.error("Error deleting nodes"); }
  
  console.log("Deleting document...");
  try {
    await api.delete(`/legal-documents/${docIdString}`);
    console.log("Done!");
  } catch(e) { console.error("Error deleting document"); }
}

run().catch(console.error);
