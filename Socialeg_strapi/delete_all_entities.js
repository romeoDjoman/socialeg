const axios = require('axios');
const api = axios.create({ baseURL: 'http://127.0.0.1:1337/api', headers: { Authorization: `Bearer my-super-secret-token` } });

async function wipe(endpoint) {
  while (true) {
    const res = await api.get(`/${endpoint}?pagination[pageSize]=100`);
    const data = res.data.data;
    if (data.length === 0) break;
    for (const item of data) {
      await api.delete(`/${endpoint}/${item.documentId}`);
    }
    console.log(`Deleted ${data.length} ${endpoint}`);
  }
}

async function run() {
  await wipe('legal-articles');
  await wipe('document-nodes');
  await wipe('legal-documents');
  console.log("All wiped!");
}
run().catch(console.error);
