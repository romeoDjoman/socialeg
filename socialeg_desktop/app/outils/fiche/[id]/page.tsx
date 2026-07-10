import React from 'react';
import AppLayout from '@/components/layout/AppLayout';
import PlaceholderPage from '@/components/ui/PlaceholderPage';

export default function OutilFichePage() {
  return (
    <AppLayout>
      <PlaceholderPage 
        title="Fiche Pratique"
        description="Le lecteur spécifique pour les démarches et fiches pratiques."
      />
    </AppLayout>
  );
}
