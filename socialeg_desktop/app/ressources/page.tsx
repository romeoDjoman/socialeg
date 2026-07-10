import React from 'react';
import { getDomains, getLegalDocuments } from '@/services/api';
import RessourcesClient from '@/components/ui/RessourcesClient';

export default async function RessourcesPage() {
  // Récupération dynamique depuis l'API Laravel
  const domains = await getDomains();
  const documents = await getLegalDocuments();

  return (
    <RessourcesClient domains={domains} documents={documents} />
  );
}

