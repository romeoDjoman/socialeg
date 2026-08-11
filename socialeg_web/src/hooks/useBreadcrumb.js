import { useApp } from '../context/AppContext';
import { useDocumentStore } from '../store/useDocumentStore';
import { useNewsStore } from '../store/useNewsStore';

/**
 * Custom Hook: useBreadcrumb()
 * Dérive STRICTEMENT et dynamiquement la hiérarchie du Fil d'Ariane :
 * 1) Niveau 0 (Main Sidebar - ActivityBar) : Le module actif (ex: Textes officiels, Actualités, Revues)
 * 2) Niveau 1 (Domaine Principal) : Dérivé du document actif (ex: Droit du travail OU Droit de prévoyance)
 * 3) Niveau 2 (Document Global) : Le titre du document Niveau 2 actif (ex: Code du Travail Ivoirien)
 *
 * RÈGLE STRICTE PRODUIT :
 * Le Fil d'Ariane s'arrête au Niveau 2. Il ne contient JAMAIS le nom de l'article ou de la section lue !
 * Exemple exact : Textes officiels > Droit du travail > Code du Travail Ivoirien
 */
export function useBreadcrumb() {
  const {
    activeActivity,
    openArticles,
    activeArticleId,
    revuesArticles,
    activeRevueId
  } = useApp();

  const { currentDocument } = useDocumentStore();
  const { activeNews } = useNewsStore();

  // Niveau 0 : Modules Principaux
  const moduleMap = {
    explorer: { id: 'explorer', label: 'Textes officiels' },
    news: { id: 'news', label: 'Actualités' },
    revues: { id: 'revues', label: 'Revues' },
    tools: { id: 'tools', label: 'Outils Pratiques' },
    task: { id: 'task', label: 'Assistant IA' },
    lexicon: { id: 'lexicon', label: 'Lexique' },
    box: { id: 'box', label: 'Ma Box' },
    plugins: { id: 'plugins', label: 'Plugins' },
    settings: { id: 'settings', label: 'Paramètres' }
  };

  const currentModule = moduleMap[activeActivity] || moduleMap.explorer;

  // Module : Textes officiels
  if (activeActivity === 'explorer') {
    // Si aucun onglet de texte n'est ouvert, on s'arrête au Niveau 0
    if (!openArticles || openArticles.length === 0 || !activeArticleId) {
      return [
        { level: 0, label: currentModule.label }
      ];
    }

    // Récupération STRICTE du document actuellement actif dans les onglets (Single Source of Truth)
    const activeDoc = openArticles.find(doc => doc.id === activeArticleId) || openArticles[0];
    const displayDoc = currentDocument || activeDoc;

    // Niveau 1 : Domaine du document actif (Droit du travail OU Droit de prévoyance)
    const domainLabel = displayDoc.domainName || (displayDoc.domainId === 'prevoyance' ? 'Droit de prévoyance' : 'Droit du travail');

    // Niveau 2 : Titre exact du document de Niveau 2 (ex: Code du Travail Ivoirien)
    const documentTitle = displayDoc.title || displayDoc.code || displayDoc.name;

    // RÈGLE STRICTE : Arrêt impératif au Niveau 2 (Exactement 3 éléments !)
    return [
      { level: 0, label: currentModule.label },
      { level: 1, label: domainLabel },
      { level: 2, label: documentTitle }
    ];
  }

  // Module : Actualités
  if (activeActivity === 'news') {
    if (!activeNews) {
      return [
        { level: 0, label: currentModule.label }
      ];
    }
    const category = activeNews.category || 'Informations';
    const title = activeNews.title || 'Actualité';

    return [
      { level: 0, label: currentModule.label },
      { level: 1, label: category },
      { level: 2, label: title }
    ];
  }

  // Module : Revues
  if (activeActivity === 'revues') {
    const activeRevue = revuesArticles.find(r => r.id === activeRevueId) || revuesArticles[0];
    const domain = activeRevue?.domain || 'Doctrine';
    const title = activeRevue?.title || 'Fiche d\'analyse';

    return [
      { level: 0, label: currentModule.label },
      { level: 1, label: domain },
      { level: 2, label: title }
    ];
  }

  // Autres modules (Outils, Assistant IA, etc.)
  return [
    { level: 0, label: currentModule.label }
  ];
}

export default useBreadcrumb;
