#!/bin/bash
find ../socialeg_data -name "*.json" | while read file; do
  echo "Uploading $file"
  node scripts/import_legal_document.js "$file"
done

