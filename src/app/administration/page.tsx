'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Header } from '@/components/ui/Header';
import { Footer } from '@/components/ui/Footer';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { LegalStatusBadge } from '@/components/ui/LegalStatusBadge';
import {
  ShieldAlert,
  FileText,
  Upload,
  CheckCircle,
  Clock,
  Archive,
  AlertTriangle,
  History,
  Lock,
  Plus
} from 'lucide-react';

export default function AdministrationPage() {
  const [activeTab, setActiveTab] = useState<'WORKFLOW' | 'IMPORT' | 'SIGNALEMENTS' | 'AUDIT'>('WORKFLOW');
  const [importStatus, setImportStatus] = useState<'idle' | 'success'>('idle');

  const pendingReviews = [
    {
      id: 'doc-rev-1',
      title: 'Arrêté d’application n° 2024-08 fixant le barème des salaires minima catégoriels',
      nature: 'Arrêté ministériel',
      submittedBy: 'Éditeur Juridique',
      submittedAt: '23 nov. 2024',
      stage: 'EN_VERIFICATION',
      statusNote: 'Vérification du tableau des coefficients hiérarchiques requise avant publication.'
    },
    {
      id: 'doc-rev-2',
      title: 'Avenant n° 3 à la Convention Collective du Secteur Bancaire et Financier',
      nature: 'Convention collective',
      submittedBy: 'Juriste Documentaliste',
      submittedAt: '20 nov. 2024',
      stage: 'VALIDE',
      statusNote: 'Contrôle d’intégrité effectué. Prêt pour publication au corpus public.'
    }
  ];

  const errorReports = [
    {
      id: 'err-1',
      date: '24 nov. 2024',
      articleRef: 'Article 18.15 du Code du travail',
      type: 'TYPO',
      description: 'Coquille signalée sur l’orthographe du mot « conciliation » au second alinéa.',
      status: 'EN_COURS'
    },
    {
      id: 'err-2',
      date: '21 nov. 2024',
      articleRef: 'Article 35 du Code de prévoyance sociale',
      type: 'METADONNEES',
      description: 'Préciser la date du décret d’application revalorisant les indemnités journalières.',
      status: 'TRAITE'
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F2]">
      <Header />

      <main className="container mx-auto py-8 px-4 flex-1">
        <Breadcrumb items={[{ label: 'Administration éditoriale' }]} />

        {/* En-tête Back-office */}
        <div className="bg-[#173F35] text-[#FFFFFF] rounded-[3px] p-6 mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Lock className="w-5 h-5 text-[#B67D42]" />
              <h1 className="font-serif text-2xl font-bold">
                Back-office éditorial & Consolidation juridique
              </h1>
            </div>
            <p className="text-xs text-[#EDEBE0] font-sans">
              Espace réservé aux juristes validateurs et administrateurs documentaires de Socialeg.
            </p>
          </div>

          <div className="flex gap-2">
            <span className="text-xs bg-[#315B4C] text-[#F8F7F2] px-3 py-1.5 rounded-[2px] font-semibold border border-[#467866]">
              Rôle : Juriste Validateur en chef
            </span>
          </div>
        </div>

        {/* Métriques d'intégrité */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-8 text-xs font-sans">
          <div className="bg-[#FFFFFF] border border-[#DDE1DC] p-4 rounded-[2px]">
            <span className="text-[#66706A] block mb-1">Textes publiés au corpus</span>
            <span className="font-serif text-2xl font-bold text-[#173F35]">14 textes</span>
            <span className="text-[11px] text-[#13543A] block mt-1">100% vérifiés JORCI</span>
          </div>

          <div className="bg-[#FFFFFF] border border-[#DDE1DC] p-4 rounded-[2px]">
            <span className="text-[#66706A] block mb-1">En cours de vérification</span>
            <span className="font-serif text-2xl font-bold text-[#8A5200]">2 textes</span>
            <span className="text-[11px] text-[#8A5200] block mt-1">Revue juriste requise</span>
          </div>

          <div className="bg-[#FFFFFF] border border-[#DDE1DC] p-4 rounded-[2px]">
            <span className="text-[#66706A] block mb-1">Signalements de coquilles</span>
            <span className="font-serif text-2xl font-bold text-[#173F35]">2 reçus</span>
            <span className="text-[11px] text-[#13543A] block mt-1">1 traité / 1 en cours</span>
          </div>

          <div className="bg-[#FFFFFF] border border-[#DDE1DC] p-4 rounded-[2px]">
            <span className="text-[#66706A] block mb-1">Empreintes SHA-256</span>
            <span className="font-serif text-2xl font-bold text-[#13543A]">100% conformes</span>
            <span className="text-[11px] text-[#66706A] block mt-1">Aucune divergence</span>
          </div>
        </div>

        {/* Navigation des modules d'administration */}
        <div className="flex flex-col md:flex-row gap-6 items-start">
          <aside className="w-full md:w-64 shrink-0 bg-[#FFFFFF] border border-[#DDE1DC] rounded-[3px] p-3 text-xs font-sans space-y-1">
            <button
              onClick={() => setActiveTab('WORKFLOW')}
              className={`w-full text-left px-3 py-2.5 rounded-[2px] flex items-center gap-2 font-semibold transition-colors ${
                activeTab === 'WORKFLOW' ? 'bg-[#173F35] text-[#FFFFFF]' : 'hover:bg-[#F8F7F2] text-[#202522]'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>Workflow de validation (2)</span>
            </button>

            <button
              onClick={() => setActiveTab('IMPORT')}
              className={`w-full text-left px-3 py-2.5 rounded-[2px] flex items-center gap-2 font-semibold transition-colors ${
                activeTab === 'IMPORT' ? 'bg-[#173F35] text-[#FFFFFF]' : 'hover:bg-[#F8F7F2] text-[#202522]'
              }`}
            >
              <Upload className="w-4 h-4" />
              <span>Importer un texte juridique</span>
            </button>

            <button
              onClick={() => setActiveTab('SIGNALEMENTS')}
              className={`w-full text-left px-3 py-2.5 rounded-[2px] flex items-center gap-2 font-semibold transition-colors ${
                activeTab === 'SIGNALEMENTS' ? 'bg-[#173F35] text-[#FFFFFF]' : 'hover:bg-[#F8F7F2] text-[#202522]'
              }`}
            >
              <AlertTriangle className="w-4 h-4" />
              <span>Traitement des signalements</span>
            </button>

            <button
              onClick={() => setActiveTab('AUDIT')}
              className={`w-full text-left px-3 py-2.5 rounded-[2px] flex items-center gap-2 font-semibold transition-colors ${
                activeTab === 'AUDIT' ? 'bg-[#173F35] text-[#FFFFFF]' : 'hover:bg-[#F8F7F2] text-[#202522]'
              }`}
            >
              <History className="w-4 h-4" />
              <span>Journal d'audit & Traçabilité</span>
            </button>
          </aside>

          {/* Contenu de gestion */}
          <div className="flex-1 w-full bg-[#FFFFFF] border border-[#DDE1DC] rounded-[3px] p-6 text-xs font-sans">
            {activeTab === 'WORKFLOW' && (
              <div>
                <h2 className="font-serif text-lg font-bold text-[#173F35] mb-2">
                  Textes en attente de vérification et publication
                </h2>
                <p className="text-[#66706A] mb-4">
                  Cycle éditorial strict : <em>Brouillon → Importé → En vérification → Validé → Publié</em>.
                </p>

                <div className="space-y-4">
                  {pendingReviews.map((rev) => (
                    <div key={rev.id} className="border border-[#DDE1DC] p-4 rounded-[2px] bg-[#F8F7F2]">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-semibold text-[#B67D42]">{rev.nature}</span>
                        <span className="bg-[#FEF8ED] text-[#8A5200] font-semibold px-2 py-0.5 rounded-[2px] border border-[#F7E2B5]">
                          {rev.stage === 'VALIDE' ? 'Validé par juriste' : 'En vérification'}
                        </span>
                      </div>
                      <h3 className="font-serif text-base font-bold text-[#173F35] mb-1">
                        {rev.title}
                      </h3>
                      <p className="text-xs text-[#202522] mb-3">
                        {rev.statusNote}
                      </p>
                      <div className="flex justify-between items-center text-[11px] text-[#66706A] pt-3 border-t border-[#DDE1DC]">
                        <span>Soumis par {rev.submittedBy} le {rev.submittedAt}</span>
                        <div className="flex gap-2">
                          <button type="button" className="btn btn-secondary btn-sm">Examiner les articles</button>
                          <button type="button" className="btn btn-primary btn-sm">Approuver & Publier</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'IMPORT' && (
              <div>
                <h2 className="font-serif text-lg font-bold text-[#173F35] mb-2">
                  Formulaire d’importation et d’indexation de texte
                </h2>
                <p className="text-[#66706A] mb-4">
                  Renseignez les métadonnées officielles issues du Journal Officiel de Côte d'Ivoire.
                </p>

                {importStatus === 'success' ? (
                  <div className="bg-[#EAF6F0] border border-[#BAE3D0] p-6 rounded-[2px] text-center">
                    <CheckCircle className="w-8 h-8 text-[#13543A] mx-auto mb-2" />
                    <h3 className="font-serif text-base font-bold text-[#13543A]">Document importé dans le sas éditorial !</h3>
                    <p className="text-xs text-[#202522] mt-1 mb-4">
                      Le texte a été enregistré avec le statut <strong>EN_VERIFICATION</strong>.
                    </p>
                    <button type="button" onClick={() => setImportStatus('idle')} className="btn btn-secondary btn-sm">
                      Importer un autre texte
                    </button>
                  </div>
                ) : (
                  <form onSubmit={(e) => { e.preventDefault(); setImportStatus('success'); }} className="space-y-4">
                    <div>
                      <label className="font-semibold text-[#202522] block mb-1">Intitulé officiel complet</label>
                      <input
                        type="text"
                        required
                        placeholder="Ex : Décret n° 2024-110 portant..."
                        className="w-full px-3 py-2 border border-[#DDE1DC] rounded-[2px] bg-[#F8F7F2] focus:bg-[#FFFFFF]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="font-semibold text-[#202522] block mb-1">Numéro officiel JORCI</label>
                        <input
                          type="text"
                          required
                          placeholder="Ex : Loi n° 2024-..."
                          className="w-full px-3 py-2 border border-[#DDE1DC] rounded-[2px] bg-[#F8F7F2] focus:bg-[#FFFFFF]"
                        />
                      </div>
                      <div>
                        <label className="font-semibold text-[#202522] block mb-1">Date d'adoption</label>
                        <input
                          type="date"
                          required
                          className="w-full px-3 py-2 border border-[#DDE1DC] rounded-[2px] bg-[#F8F7F2] focus:bg-[#FFFFFF]"
                        />
                      </div>
                    </div>

                    <button type="submit" className="btn btn-primary w-full py-2.5 flex items-center justify-center gap-2">
                      <Plus className="w-4 h-4" />
                      <span>Enregistrer dans le sas de vérification</span>
                    </button>
                  </form>
                )}
              </div>
            )}

            {activeTab === 'SIGNALEMENTS' && (
              <div>
                <h2 className="font-serif text-lg font-bold text-[#173F35] mb-2">
                  Signalements d'erreurs soumis par les usagers
                </h2>
                <div className="space-y-3 mt-4">
                  {errorReports.map((err) => (
                    <div key={err.id} className="border border-[#DDE1DC] p-3 rounded-[2px] flex justify-between items-center">
                      <div>
                        <span className="font-semibold text-[#173F35]">{err.articleRef}</span>
                        <p className="text-[#202522] mt-0.5">{err.description}</p>
                        <span className="text-[11px] text-[#66706A]">Reçu le {err.date}</span>
                      </div>
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-[2px] border ${
                        err.status === 'TRAITE' ? 'bg-[#EAF6F0] text-[#13543A] border-[#BAE3D0]' : 'bg-[#FEF8ED] text-[#8A5200] border-[#F7E2B5]'
                      }`}>
                        {err.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'AUDIT' && (
              <div>
                <h2 className="font-serif text-lg font-bold text-[#173F35] mb-2">
                  Journal d'audit et traçabilité des modifications
                </h2>
                <div className="space-y-2 mt-4 font-mono text-[11px] text-[#66706A]">
                  <div className="p-2 border-b border-[#DDE1DC]">
                    [2024-11-20 14:32] JURISTE_01 : Consolidation validée pour Code du travail (Loi 2015-532).
                  </div>
                  <div className="p-2 border-b border-[#DDE1DC]">
                    [2024-11-18 09:15] JURISTE_02 : Indexation des articles 12 et 35 du Code de prévoyance sociale.
                  </div>
                  <div className="p-2 border-b border-[#DDE1DC]">
                    [2024-11-15 16:45] ADMIN_DOC : Synchronisation de la Convention Collective Interprofessionnelle.
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
