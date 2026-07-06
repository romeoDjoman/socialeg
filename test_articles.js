const http = require('http');

http.get('http://127.0.0.1:1337/api/legal-articles?pagination[pageSize]=1', (res) => {
  let data = '';
  res.on('data', (c) => data += c);
  res.on('end', () => {
    const json = JSON.parse(data);
    console.log(`Total articles in DB: ${json.meta.pagination.total}`);
  });
});
