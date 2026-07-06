const http = require('http');

// Find the ID of the Code du travail document
http.get('http://127.0.0.1:1337/api/legal-documents?filters[title][$containsi]=Code%20du%20Travail', (res) => {
  let data = '';
  res.on('data', (c) => data += c);
  res.on('end', () => {
    const docs = JSON.parse(data).data;
    if (docs.length === 0) return console.log('Doc not found');
    const docId = docs[0].id;
    console.log(`Code du travail ID: ${docId}`);
    
    // Now get its nodes
    http.get(`http://127.0.0.1:1337/api/document-nodes?filters[legal_document][id][$eq]=${docId}&populate=parent&pagination[pageSize]=1000`, (res2) => {
      let data2 = '';
      res2.on('data', (c) => data2 += c);
      res2.on('end', () => {
        const nodes = JSON.parse(data2).data;
        console.log(`Found ${nodes.length} nodes for document ${docId}`);
        // Let's trace parent of Titre I
        const titre1 = nodes.find(n => n.title === 'TITRE I : EMPLOI');
        console.log('Titre I: ', titre1 ? titre1.id : 'missing');
        // Trace children of Titre I
        const children = nodes.filter(n => n.parent && n.parent.id === titre1?.id);
        console.log('Children of Titre I: ', children.map(c => c.title));
      });
    });
  });
});
