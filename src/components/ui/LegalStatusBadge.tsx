import React from 'react';
import { LegalStatus } from '@/server/db/types';

interface LegalStatusBadgeProps {
  status: LegalStatus;
  className?: string;
}

export function LegalStatusBadge({ status, className = '' }: LegalStatusBadgeProps) {
  let label = 'Statut à vérifier';
  let cssClass = 'to-verify';

  switch (status) {
    case 'EN_VIGUEUR':
      label = 'En vigueur';
      cssClass = 'in-force';
      break;
    case 'MODIFIE':
      label = 'Modifié';
      cssClass = 'amended';
      break;
    case 'ABROGE':
      label = 'Abrogé';
      cssClass = 'repealed';
      break;
    case 'PARTIELLEMENT_ABROGE':
      label = 'Partiellement abrogé';
      cssClass = 'repealed';
      break;
    case 'ENTREE_EN_VIGUEUR_DIFFIREE':
      label = 'Entrée différée';
      cssClass = 'deferred';
      break;
    case 'A_VERIFIER':
    default:
      label = 'À vérifier';
      cssClass = 'to-verify';
      break;
  }

  return (
    <span className={`status-badge ${cssClass} ${className}`}>
      {label}
    </span>
  );
}
