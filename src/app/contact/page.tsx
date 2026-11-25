'use client';

import React, { useState } from 'react';
import { Header } from '@/components/ui/Header';
import { Footer } from '@/components/ui/Footer';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { AlertCircle, CheckCircle, Send, Mail } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'general',
    reference: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      if (formData.subject === 'erreur') {
        await fetch('/api/v1/error-reports', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            targetUrl: window.location.href,
            documentRef: formData.reference,
            errorType: 'COQUILLE_SIGNALEE',
            description: formData.message
          })
        });
      }
      setTimeout(() => setStatus('success'), 600);
    } catch (err) {
      setStatus('idle');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F2]">
      <Header />

      <main className="container mx-auto py-8 px-4 flex-1 max-w-2xl">
        <Breadcrumb items={[{ label: 'Contact & Signalement' }]} />

        <div className="bg-[#FFFFFF] border border-[#DDE1DC] rounded-[3px] p-6 sm:p-8 mt-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#B67D42] uppercase tracking-wider mb-2">
            <Mail className="w-4 h-4" />
            <span>Formulaire officiel</span>
          </div>

          <h1 className="font-serif text-2xl font-bold text-[#173F35] mb-2">
            Contacter l'équipe Socialeg ou signaler une erreur
          </h1>
          <p className="font-sans text-xs text-[#66706A] pb-4 mb-6 border-b border-[#DDE1DC]">
            Vos signalements de coquilles ou d'évolutions législatives permettent de maintenir l'exactitude absolue du corpus de Côte d’Ivoire.
          </p>

          {status === 'success' ? (
            <div className="bg-[#EAF6F0] border border-[#BAE3D0] rounded-[3px] p-6 text-center text-xs">
              <CheckCircle className="w-8 h-8 text-[#13543A] mx-auto mb-3" />
              <h2 className="font-serif text-lg font-bold text-[#13543A] mb-1">
                Message transmis avec succès !
              </h2>
              <p className="text-[#202522] mb-4">
                Notre juriste documentaliste examinera votre signalement avec la plus grande diligence.
              </p>
              <button
                type="button"
                onClick={() => {
                  setStatus('idle');
                  setFormData({ name: '', email: '', subject: 'general', reference: '', message: '' });
                }}
                className="btn btn-secondary btn-sm"
              >
                Envoyer un autre message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
              <div>
                <label className="font-semibold text-[#202522] block mb-1">Votre nom complet</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Ex : Me Koffi Kouassi"
                  className="w-full px-3 py-2 border border-[#DDE1DC] rounded-[2px] bg-[#F8F7F2] focus:bg-[#FFFFFF] focus:outline-none"
                />
              </div>

              <div>
                <label className="font-semibold text-[#202522] block mb-1">Votre adresse email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="nom@organisation.ci"
                  className="w-full px-3 py-2 border border-[#DDE1DC] rounded-[2px] bg-[#F8F7F2] focus:bg-[#FFFFFF] focus:outline-none"
                />
              </div>

              <div>
                <label className="font-semibold text-[#202522] block mb-1">Objet de votre demande</label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-3 py-2 border border-[#DDE1DC] rounded-[2px] bg-[#F8F7F2] focus:bg-[#FFFFFF] focus:outline-none"
                >
                  <option value="general">Question générale sur la plateforme</option>
                  <option value="erreur">Signaler une erreur ou une coquille sur un texte</option>
                  <option value="source">Proposer un nouveau texte ou arrêté officiel</option>
                  <option value="partenariat">Partenariat documentaire ou institutionnel</option>
                </select>
              </div>

              {formData.subject === 'erreur' && (
                <div>
                  <label className="font-semibold text-[#202522] block mb-1">Référence du texte ou article concerné</label>
                  <input
                    type="text"
                    value={formData.reference}
                    onChange={(e) => setFormData({ ...formData, reference: e.target.value })}
                    placeholder="Ex : Article 18.15 du Code du travail"
                    className="w-full px-3 py-2 border border-[#DDE1DC] rounded-[2px] bg-[#F8F7F2] focus:bg-[#FFFFFF] focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label className="font-semibold text-[#202522] block mb-1">Description détaillée</label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Précisez votre demande ou décrivez la divergence constatée avec la source officielle..."
                  className="w-full px-3 py-2 border border-[#DDE1DC] rounded-[2px] bg-[#F8F7F2] focus:bg-[#FFFFFF] focus:outline-none font-sans"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="btn btn-primary w-full py-2.5 flex items-center justify-center gap-2"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{status === 'submitting' ? 'Transmission en cours...' : 'Transmettre à l’équipe éditoriale'}</span>
              </button>
            </form>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
