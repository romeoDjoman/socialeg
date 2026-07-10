import React from 'react';
import { getLegalDocument } from '@/services/api';
import { Book, Calendar, Shield, ExternalLink } from 'lucide-react';

export default async function DocumentSummaryPage({
  params,
}: {
  params: { id: string };
}) {
  const document = await getLegalDocument(params.id);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-3xl">
      <div className="mb-6 flex items-center gap-2 text-sm font-semibold text-primary-600 dark:text-primary-400 tracking-wide uppercase">
        <Book size={16} />
        <span>Vue d'ensemble</span>
      </div>
      
      <h1 className="text-4xl md:text-5xl font-extrabold text-neutral-900 dark:text-white tracking-tight leading-tight mb-6">
        {document.title}
      </h1>
      
      <div className="flex flex-wrap items-center gap-4 mb-8">
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800 dark:bg-primary-900/50 dark:text-primary-300">
          <Shield size={12} className="mr-1" />
          {document.domain.name}
        </span>
        {document.status && (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 border border-green-200 dark:border-green-800">
            {document.status}
          </span>
        )}
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed mb-10">
        <p>{document.description || "Aucune description détaillée n'est disponible pour ce document."}</p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-800 flex flex-col gap-1">
          <span className="text-sm font-medium text-neutral-500 dark:text-neutral-400 flex items-center gap-2">
            <Calendar size={14} /> Date de promulgation
          </span>
          <span className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
            {document.promulgationDate ? new Date(document.promulgationDate).toLocaleDateString('fr-FR') : 'Non spécifiée'}
          </span>
        </div>
        <div className="p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-800 flex flex-col gap-1">
          <span className="text-sm font-medium text-neutral-500 dark:text-neutral-400 flex items-center gap-2">
            <ExternalLink size={14} /> Source officielle
          </span>
          <span className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 truncate" title={document.officialSource || ''}>
            {document.officialSource || 'Non spécifiée'}
          </span>
        </div>
      </div>
      
      <div className="mt-12 p-8 rounded-2xl border-2 border-dashed border-neutral-200 dark:border-neutral-800 text-center">
        <p className="text-neutral-500 dark:text-neutral-400 font-medium">
          Sélectionnez un chapitre dans le menu de navigation à gauche pour commencer la lecture.
        </p>
      </div>
    </div>
  );
}
