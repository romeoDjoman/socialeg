const http = require('http');

http.get('http://127.0.0.1:1337/api/legal-documents', (res) => {
  let data = '';
  res.on('data', (c) => data += c);
  res.on('end', () => {
    const docs = JSON.parse(data).data;
    console.log("Documents in DB:");
    docs.forEach(d => console.log(`${d.id}: ${d.title}`));
  });
});
