import React from 'react';
import AppLayout from '@/components/layout/AppLayout';
import PlaceholderPage from '@/components/ui/PlaceholderPage';

export default function ExpertDetailPage() {
  return (
    <AppLayout>
      <PlaceholderPage 
        title="Profil de l'Expert"
        description="La biographie de l'expert et la liste de ses analyses seront affichées ici."
      />
    </AppLayout>
  );
}
