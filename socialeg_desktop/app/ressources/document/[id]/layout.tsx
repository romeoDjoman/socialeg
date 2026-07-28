import React from 'react';
import AppLayout from '@/components/layout/AppLayout';
import SecondarySidebarClient from '@/components/layout/SecondarySidebarClient';
import { getLegalDocument, getDocumentNodes } from '@/services/api';

export default async function ResourceLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { id: string };
}) {
  const documentId = parseInt(params.id, 10);
  
  // Fetch document details and tree nodes concurrently
  const [document, nodes] = await Promise.all([
    getLegalDocument(documentId),
    getDocumentNodes(documentId),
  ]);

  return (
    <AppLayout
      secondarySidebar={<SecondarySidebarClient document={document} nodes={nodes} />}
      // We will let the individual pages handle the TableOfContents if they want
      // Or we can pass a Client Component TOC that listens to active headers later.
    >
      {children}
    </AppLayout>
  );
}
