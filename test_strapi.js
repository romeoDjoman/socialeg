const http = require('http');

http.get('http://127.0.0.1:1337/api/document-nodes?populate=parent&pagination[pageSize]=1', (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    console.log(JSON.stringify(JSON.parse(data), null, 2));
  });
});
