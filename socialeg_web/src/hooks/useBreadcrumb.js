import { useApp } from '../context/AppContext';

/**
 * Custom Hook: useBreadcrumb()
 * Dérive STRICTEMENT et dynamiquement la hiérarchie du Fil d'Ariane à partir de :
 * 1) Niveau 0 (Main Sidebar - ActivityBar) : Le module actif (ex: Textes officiels, Actualités, Revues)
 * 2) Les métadonnées du document actuellement ouvert dans l'onglet (Tab) actif.
 *
 * RÈGLE D'ARBORESCENCE ABSOLUE :
 * Niveau 0 : Module principal (ex: "Textes officiels")
 * Niveau 1 : Domaine principal (ex: "Droit du travail" OU "Droit de prévoyance")
 * Niveau 2 : Texte / Code choisi (ex: "Code du Travail Ivoirien", "Code de Prévoyance Sociale")
 * Niveau 3 : Article ou Chapitre lu (ex: "Article L1234-9")
 */
export function useBreadcrumb() {
  const {
    activeActivity,
    openArticles,
    activeArticleId,
    newsArticles,
    activeNewsId,
    revuesArticles,
    activeRevueId
  } = useApp();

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

    // Récupération STRICTE du document actuellement actif dans les onglets
    const activeDoc = openArticles.find(doc => doc.id === activeArticleId) || openArticles[0];

    // Niveau 1 : Domaine du document actif
    const domainLabel = activeDoc.domainName || (activeDoc.domainId === 'prevoyance' ? 'Droit de prévoyance' : 'Droit du travail');

    // Niveau 2 : Code ou Type de Texte
    const codeLabel = activeDoc.code || 'Texte Officiel';

    // Niveau 3 : Nom de l'Article ou du Chapitre
    const articleLabel = activeDoc.name || activeDoc.title;

    return [
      { level: 0, label: currentModule.label },
      { level: 1, label: domainLabel },
      { level: 2, label: codeLabel },
      { level: 3, label: articleLabel }
    ];
  }

  // Module : Actualités
  if (activeActivity === 'news') {
    const activeNews = newsArticles.find(n => n.id === activeNewsId) || newsArticles[0];
    const category = activeNews?.category || 'Recherche & Fil Info';
    const title = activeNews?.title || 'Article d\'actualité';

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
