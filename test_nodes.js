const http = require('http');

http.get('http://127.0.0.1:1337/api/document-nodes?pagination[pageSize]=1000', (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    const json = JSON.parse(data);
    const nodes = json.data;
    console.log(`Total nodes in DB: ${json.meta.pagination.total}`);
    // Count nodes by levelType
    const counts = {};
    nodes.forEach(n => {
      counts[n.levelType] = (counts[n.levelType] || 0) + 1;
    });
    console.log(counts);
    
    // Check if TITRE I exists
    const titre1 = nodes.find(n => n.title.includes('TITRE 1') || n.title.includes('TITRE I'));
    console.log(titre1 ? 'Found Titre 1: ' + titre1.title : 'Titre 1 missing');
  });
});
