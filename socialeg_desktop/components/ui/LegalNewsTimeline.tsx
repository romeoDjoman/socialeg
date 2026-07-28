import React from 'react';
import Link from 'next/link';

export default function LegalNewsTimeline() {
  const newsItems = [
    {
      id: 1,
      date: '6 Juil. 2026',
      category: 'FLASH INFO',
      title: 'Code du Travail et PME : Éviter les lourdes sanctions prud\'homales',
      excerpt: 'Les nouvelles directives de l\'inspection du travail ciblent spécifiquement les retards de déclaration à la CNPS. Découvrez comment mettre votre entreprise en conformité.',
      badgeColor: 'bg-purple-50 text-purple-700'
    },
    {
      id: 2,
      date: '2 Juil. 2026',
      category: 'LÉGISLATION',
      title: 'Publication de la nouvelle Convention Collective du Commerce',
      excerpt: 'La refonte tant attendue de la grille salariale du secteur du commerce a été adoptée. Quels impacts sur la masse salariale des entreprises ?',
      badgeColor: 'bg-primary-50 text-primary-700'
    },
    {
      id: 3,
      date: '28 Juin 2026',
      category: 'JURISPRUDENCE',
      title: 'Licenciement économique : la Cour de Cassation précise les motifs valables',
      excerpt: 'Un arrêt récent redéfinit la notion de "difficultés économiques" pour les entreprises de moins de 50 salariés. Analyse détaillée.',
      badgeColor: 'bg-blue-50 text-blue-700'
    }
  ];

  return (
    <div className="w-full mb-16 bg-white dark:bg-neutral-900 border border-neutral-200/60 dark:border-neutral-800/60 rounded-[24px] p-6 md:p-8">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">Dernières publications</h2>
      
      <div className="relative border-l-2 border-gray-100 dark:border-neutral-800 ml-3">
        {newsItems.map((item, index) => (
          <Link 
            href={`/actualites/${item.id}`} 
            key={item.id}
            className="group block relative pl-6 py-5 -ml-[3px] hover:bg-[#F5F5F7] dark:hover:bg-neutral-800/50 rounded-xl transition-colors pr-4 -mr-4"
          >
            {/* Point de timeline */}
            <div className="absolute left-[-5px] top-7 w-2.5 h-2.5 rounded-full bg-gray-300 dark:bg-neutral-600 group-hover:bg-primary-500 transition-colors border-2 border-white dark:border-neutral-900 shadow-sm"></div>
            
            <div className="flex items-center gap-3 mb-1">
              <span className="text-sm text-gray-500 dark:text-neutral-400">{item.date}</span>
              <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded ${item.badgeColor}`}>
                {item.category}
              </span>
            </div>
            
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-2 leading-snug">
              {item.title}
            </h3>
            
            <p className="text-sm text-gray-500 dark:text-neutral-400 mt-1.5 line-clamp-2">
              {item.excerpt}
            </p>
            
            <span className="inline-flex items-center text-sm font-medium text-primary-700 dark:text-primary-400 mt-3 group-hover:underline">
              Lire la suite &rarr;
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
