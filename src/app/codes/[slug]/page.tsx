import React from 'react';
import { notFound } from 'next/navigation';
import { Header } from '@/components/ui/Header';
import { Footer } from '@/components/ui/Footer';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { CodeReaderView } from '@/components/catalog/CodeReaderView';
import { LegalService } from '@/server/services/legal-service';

export default async function CodeDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = await LegalService.getDocumentBySlug(slug);

  if (!doc) {
    notFound();
  }

  const nodes = await LegalService.getDocumentStructure(doc.id);
  const articles = await LegalService.getArticlesByDocument(doc.id);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F2]">
      <Header />

      {/* Titre du Code et fil d'ariane */}
      <div className="bg-[#FFFFFF] border-b border-[#DDE1DC] py-4 px-4">
        <div className="container mx-auto">
          <Breadcrumb
            items={[
              { label: 'Codes juridiques', href: '/codes' },
              { label: doc.shortTitle }
            ]}
          />
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#173F35] tracking-tight">
            {doc.title}
          </h1>
          <p className="text-xs text-[#66706A] font-sans mt-1">
            {doc.officialNumber} — République de Côte d’Ivoire — Consultation documentaire
          </p>
        </div>
      </div>

      <CodeReaderView
        document={doc}
        nodes={nodes}
        articles={articles}
      />

      <Footer />
    </div>
  );
}
