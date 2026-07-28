import React from 'react';
import Link from 'next/link';
import { ChevronRight, FileText, ChevronDown, ChevronRightIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { DocumentNode, LegalDocument } from '@/types';

interface SecondarySidebarProps {
  document: LegalDocument;
  nodes: DocumentNode[];
  activeNodeId?: number;
}

export default function SecondarySidebar({ document, nodes, activeNodeId }: SecondarySidebarProps) {
  return (
    <aside className="w-[280px] h-full flex flex-col border-r border-sidebar-border bg-background flex-shrink-0 z-10 hidden md:flex">
      <div className="p-6 border-b border-sidebar-border">
        <h2 className="text-xl font-semibold tracking-tight leading-tight mb-2">{document.title}</h2>
        <p className="text-sm text-neutral-500 line-clamp-2" title={document.officialSource || ''}>
          {document.officialSource || 'Source officielle non renseignée'}
        </p>
      </div>
      
      <div className="flex-1 overflow-y-auto py-4 px-3 custom-scrollbar">
        <nav className="flex flex-col space-y-1">
          {nodes.map(node => (
            <NodeTree key={node.id} node={node} documentId={document.id} activeNodeId={activeNodeId} />
          ))}
        </nav>
      </div>
    </aside>
  );
}

// Client component trick: we can use a small client wrapper for the collapsible state, 
// or since it's a Server Component we can render it fully expanded by default, or use HTML <details>.
// Let's use <details> for a zero-JS collapsible!
function NodeTree({ node, documentId, activeNodeId, depth = 0 }: { node: DocumentNode, documentId: number, activeNodeId?: number, depth?: number }) {
  const hasChildren = node.children && node.children.length > 0;
  // Let's just make the node clickable to go to its page.
  // If it has children, we might want to also allow expanding/collapsing.
  // For simplicity, we'll link to the node page.
  const isActive = activeNodeId === node.id;
  
  const NodeLink = () => (
    <Link 
      href={`/ressources/document/${documentId}/${node.id}`}
      className={cn(
        "flex items-center w-full px-3 py-2 text-sm rounded-md transition-colors relative gap-2 text-left",
        isActive 
          ? "bg-sidebar-active text-primary-600 dark:text-primary-400 font-semibold" 
          : "text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-black/5 dark:hover:bg-white/5 font-medium"
      )}
      title={node.title}
    >
      {isActive && (
        <div className="absolute left-[-13px] top-1/2 -translate-y-1/2 w-[2px] h-6 bg-primary-500 rounded-full" />
      )}
      {!hasChildren && <FileText size={14} className={isActive ? "text-primary-500" : "text-neutral-400 shrink-0"} />}
      <span className="truncate">{node.title}</span>
    </Link>
  );

  if (!hasChildren) {
    return <NodeLink />;
  }

  // If it has children, we use HTML details/summary for CSS-only accordion
  return (
    <details className="group mb-2" open>
      <summary className="flex items-center w-full px-3 py-2 text-sm font-semibold text-neutral-900 dark:text-neutral-100 hover:bg-black/5 dark:hover:bg-white/5 rounded-md transition-colors text-left cursor-pointer list-none [&::-webkit-details-marker]:hidden">
        <ChevronRight size={16} className="mr-2 text-neutral-400 group-open:rotate-90 transition-transform shrink-0" />
        <span className="truncate">{node.title}</span>
      </summary>
      <div className="mt-1 ml-4 pl-3 border-l border-neutral-200 dark:border-neutral-800 flex flex-col gap-0.5 relative">
        {/* Render children */}
        {node.children!.map(child => (
          <NodeTree key={child.id} node={child} documentId={documentId} activeNodeId={activeNodeId} depth={depth + 1} />
        ))}
      </div>
    </details>
  );
}
