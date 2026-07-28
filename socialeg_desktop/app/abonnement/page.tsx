import React from 'react';
import AppLayout from '@/components/layout/AppLayout';
import PlaceholderPage from '@/components/ui/PlaceholderPage';

export default function AbonnementPage() {
  return (
    <AppLayout>
      <PlaceholderPage 
        title="Abonnement & Tarifs"
        description="La page de pricing avec lien vers Stripe Checkout."
      />
    </AppLayout>
  );
}
