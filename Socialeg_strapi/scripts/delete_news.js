const axios = require('axios');
const api = axios.create({ baseURL: 'http://localhost:1337/api', headers: { Authorization: `Bearer my-super-secret-token` } });

async function run() {
  const res = await api.get('/news');
  const news = res.data.data;
  for (const n of news) {
    await api.delete(`/news/${n.documentId}`);
    console.log(`Deleted ${n.documentId}`);
  }
}
run();
