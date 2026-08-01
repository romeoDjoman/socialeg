import React from 'react';
import { Shield, Check, X } from 'lucide-react';

export default function PremiumModal({ onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl shadow-xl w-full max-w-md overflow-hidden flex flex-col" style={{ animation: 'fade-in 0.2s ease-out' }}>
        
        {/* Header */}
        <div className="relative p-6 text-center border-b border-[var(--border-color-subtle)] bg-[var(--bg-app)]">
          <button 
            onClick={onClose}
            className="absolute right-4 top-4 p-1.5 rounded-full hover:bg-[var(--bg-hover)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
          >
            <X size={18} />
          </button>
          
          <div className="w-12 h-12 bg-blue-50 text-[var(--accent-color)] rounded-xl flex items-center justify-center mx-auto mb-4 border border-blue-100/50">
            <Shield size={24} />
          </div>
          
          <h2 className="text-xl font-extrabold text-[var(--text-primary)]">Débloquez Socialeg PRO</h2>
          <p className="text-sm text-[var(--text-secondary)] mt-2 leading-relaxed">
            Passez au niveau supérieur. Accédez à nos simulateurs RH avancés et sécurisez vos décisions.
          </p>
        </div>

        {/* Features list */}
        <div className="p-6">
          <ul className="space-y-3 mb-8">
            {[
              'Calcul automatique des indemnités de licenciement',
              'Générateur instantané de contrats de travail',
              'Accès illimité à la base de jurisprudence',
              'Documents mis à jour en temps réel'
            ].map((feature, idx) => (
              <li key={idx} className="flex items-center gap-3 text-[13px] font-medium text-[var(--text-primary)]">
                <div className="w-5 h-5 rounded-full bg-[var(--accent-light)] text-[var(--accent-color)] flex items-center justify-center flex-shrink-0">
                  <Check size={12} strokeWidth={3} />
                </div>
                {feature}
              </li>
            ))}
          </ul>

          <button 
            className="w-full py-3 bg-[var(--accent-color)] text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-500/25 hover:opacity-90 transition-all active:scale-[0.98]"
            onClick={onClose} // Plus tard, ça redirigera vers le tunnel de paiement
          >
            Voir les offres Premium
          </button>
          
          <p className="text-center text-[11px] text-[var(--text-muted)] mt-4">
            Annulable à tout moment. Paiement sécurisé via Stripe.
          </p>
        </div>

      </div>
    </div>
  );
}
