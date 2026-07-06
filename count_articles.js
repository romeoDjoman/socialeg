const fs = require('fs');
const data = JSON.parse(fs.readFileSync('/Users/romy/Projects_workspace/03_Web_Workspace/socialeg/socialeg_data/01_droit_du_travail/codes/travail_code_2015_code-du-travail.json', 'utf8'));

let nodesCount = 0;
let articlesCount = 0;

function count(node) {
  nodesCount++;
  if (node.articles) articlesCount += node.articles.length;
  if (node.children) node.children.forEach(count);
}
data.nodes.forEach(count);
console.log(`Nodes: ${nodesCount}, Articles: ${articlesCount}`);
