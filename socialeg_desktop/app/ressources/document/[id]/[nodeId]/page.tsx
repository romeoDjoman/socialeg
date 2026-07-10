import React from 'react';
import { getLegalArticlesByNode, getDocumentNodes } from '@/services/api';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import TableOfContents from '@/components/layout/TableOfContents';

export default async function NodeContentPage({
  params,
}: {
  params: { id: string; nodeId: string };
}) {
  const nodeId = parseInt(params.nodeId, 10);
  
  // Fetch articles for this node
  const articles = await getLegalArticlesByNode(nodeId);
  
  // We need to fetch nodes again to get the title of the current node
  const nodes = await getDocumentNodes(params.id);
  
  // Helper to find node title in tree
  const findNode = (nodesList: any[], id: number): any => {
    for (const n of nodesList) {
      if (n.id === id) return n;
      if (n.children && n.children.length > 0) {
        const found = findNode(n.children, id);
        if (found) return found;
      }
    }
    return null;
  };
  
  const currentNode = findNode(nodes, nodeId);

  return (
    <>
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-[800px] w-full">
        <div className="mb-8 pb-4 border-b border-neutral-200 dark:border-neutral-800">
          <div className="text-sm font-semibold text-primary-600 dark:text-primary-400 mb-2 tracking-wide uppercase">
            {currentNode?.type || 'Chapitre'}
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-neutral-900 dark:text-white tracking-tight leading-tight">
            {currentNode?.title || 'Contenu du chapitre'}
          </h1>
        </div>

        {articles.length === 0 ? (
          <div className="p-8 rounded-2xl bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-800 text-center">
            <p className="text-neutral-500 dark:text-neutral-400 font-medium">
              Aucun article n'a été trouvé pour ce chapitre.
            </p>
          </div>
        ) : (
          <div className="space-y-12">
            {articles.map((article) => (
              <article key={article.id} className="scroll-mt-24" id={`article-${article.id}`}>
                {/* 
                  We use an h2 here so the TableOfContents component automatically picks it up!
                  We ensure it has an ID so the TOC can scroll to it.
                */}
                <h2 
                  id={`article-${article.number || article.id}`}
                  className="text-2xl font-bold text-neutral-900 dark:text-white mb-4 group flex items-center"
                >
                  {article.title}
                  <a href={`#article-${article.number || article.id}`} className="ml-2 opacity-0 group-hover:opacity-100 text-primary-500 transition-opacity">
                    #
                  </a>
                </h2>
                
                <div className="prose prose-neutral dark:prose-invert prose-primary max-w-none text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {article.content}
                  </ReactMarkdown>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
