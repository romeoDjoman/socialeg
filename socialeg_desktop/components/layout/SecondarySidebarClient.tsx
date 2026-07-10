"use client";

import React from 'react';
import { useParams } from 'next/navigation';
import SecondarySidebar from './SecondarySidebar';
import { LegalDocument, DocumentNode } from '@/types';

export default function SecondarySidebarClient({ 
  document, 
  nodes 
}: { 
  document: LegalDocument;
  nodes: DocumentNode[];
}) {
  const params = useParams();
  const activeNodeId = params.nodeId ? parseInt(params.nodeId as string, 10) : undefined;

  return <SecondarySidebar document={document} nodes={nodes} activeNodeId={activeNodeId} />;
}
