import React from 'react';
import AppLayout from '@/components/layout/AppLayout';
import PlaceholderPage from '@/components/ui/PlaceholderPage';

export default function DomainePage({ params }: { params: { slug: string } }) {
  return (
    <AppLayout>
      <PlaceholderPage 
        title={`Textes Officiels`}
        description={`La liste des textes (Codes, Lois, Décrets) pour ce domaine est en cours d'intégration avec l'API.`}
      />
    </AppLayout>
  );
}
