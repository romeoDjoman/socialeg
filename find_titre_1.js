const http = require('http');

http.get('http://127.0.0.1:1337/api/document-nodes?pagination[pageSize]=1000', (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    const json = JSON.parse(data);
    const nodes = json.data;
    const titre1 = nodes.find(n => n.title === 'TITRE I : EMPLOI');
    console.log(titre1 ? 'FOUND TITRE I: ' + JSON.stringify(titre1) : 'TITRE I IS MISSING FROM DATABASE!');
    
    // Check Chapitre Premier
    const chap1 = nodes.find(n => n.title === 'CHAPITRE PREMIER : DISPOSITIONS GENERALES');
    console.log(chap1 ? 'FOUND CHAP 1: ' + JSON.stringify(chap1) : 'CHAP 1 IS MISSING FROM DATABASE!');
  });
});
