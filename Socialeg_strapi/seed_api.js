const http = require('http');

const baseUrl = 'http://localhost:1338/api';

function post(endpoint, data) {
  return new Promise((resolve, reject) => {
    const req = http.request(baseUrl + endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => resolve(JSON.parse(body)));
    });
    req.on('error', reject);
    req.write(JSON.stringify({ data }));
    req.end();
  });
}

function get(endpoint) {
  return new Promise((resolve, reject) => {
    const req = http.request(baseUrl + endpoint, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => resolve(JSON.parse(body)));
    });
    req.on('error', reject);
    req.end();
  });
}

async function run() {
  const docsRes = await get('/legal-documents?filters[title][$contains]=Pr%C3%A9voyance');
  const docs = docsRes.data;
  
  if (!docs || docs.length === 0) {
    console.log('No Prévoyance found.');
    return;
  }
  
  for (const doc of docs) {
    const docId = doc.documentId;
    console.log(`Seeding for ${doc.title} (${docId})...`);
    
    const livreRes = await post('/document-nodes', {
      title: "Livre I : L'organisation de la CNPS",
      levelType: "LIVRE",
      orderIndex: 1,
      legal_document: docId
    });
    const livreId = livreRes.data.documentId;
    
    const titreRes = await post('/document-nodes', {
      title: "Titre I : Création et Missions",
      levelType: "TITRE",
      orderIndex: 1,
      parent: livreId,
      legal_document: docId
    });
    const titreId = titreRes.data.documentId;
    
    const chapRes = await post('/document-nodes', {
      title: "Chapitre 1 : Dispositions générales",
      levelType: "CHAPITRE",
      orderIndex: 1,
      parent: titreId,
      legal_document: docId
    });
    const chapId = chapRes.data.documentId;
    
    await post('/legal-articles', {
      number: "Article 1",
      title: "Institution",
      content: "<p>Il est institué une Caisse Nationale de Prévoyance Sociale chargée de la gestion du régime de sécurité sociale...</p>",
      document_node: chapId,
      legal_document: docId
    });
    
    console.log('Done for', doc.title);
  }
}

run();
