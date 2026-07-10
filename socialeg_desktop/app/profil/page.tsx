import React from 'react';
import AppLayout from '@/components/layout/AppLayout';
import PlaceholderPage from '@/components/ui/PlaceholderPage';

export default function ProfilPage() {
  return (
    <AppLayout>
      <PlaceholderPage 
        title="Profil & Réglages"
        description="Paramètres du compte, déconnexion et gestion de l'abonnement."
      />
    </AppLayout>
  );
}
