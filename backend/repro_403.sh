#!/bin/bash
echo "Testing CSV Import..."
curl -v -X POST "http://localhost:8080/api/legal/documents/3/import?format=csv&clear=false" \
     -H "Content-Type: text/plain" \
     -d "Livre,Titre,Chapitre,Section,ArticleNumber,ArticleTitle,ArticleContent
LIVRE TEST,TITRE TEST,,,Art 99,Test CSV,Content CSV"
