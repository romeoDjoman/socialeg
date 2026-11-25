import { test, describe } from 'node:test';
import assert from 'node:assert';
import { LegalService } from '../src/server/services/legal-service';

describe('Socialeg — Tests d’intégrité du service juridique et de recherche', () => {

  test('Doit retourner la liste des codes juridiques officiels de Côte d’Ivoire', async () => {
    const codes = await LegalService.getDocuments('CODE');
    assert.strictEqual(codes.length >= 2, true, 'Au moins deux codes fondamentaux doivent être présents');

    const codeTravail = codes.find(c => c.slug === 'code-du-travail-2015');
    assert.ok(codeTravail, 'Le Code du travail 2015 doit être présent');
    assert.strictEqual(codeTravail.officialNumber, 'Loi n° 2015-532 du 20 juillet 2015');
    assert.strictEqual(codeTravail.status, 'EN_VIGUEUR');

    const codePrevoyance = codes.find(c => c.slug === 'code-de-prevoyance-sociale-1999');
    assert.ok(codePrevoyance, 'Le Code de prévoyance sociale doit être présent');
  });

  test('Doit charger l’arborescence hiérarchique du Code du travail', async () => {
    const nodes = await LegalService.getDocumentStructure('doc-ct-2015');
    assert.strictEqual(nodes.length > 0, true, 'L’arborescence ne doit pas être vide');

    const livre1 = nodes.find(n => n.number === 'Livre I');
    assert.ok(livre1, 'Le Livre I doit être présent');
    assert.strictEqual(livre1.title, 'Du contrat de travail');
  });

  test('Doit récupérer un article par son slug et vérifier son contenu officiel', async () => {
    const result = await LegalService.getArticleBySlug('code-du-travail-2015', 'article-15-8');
    assert.ok(result, 'L’article 15.8 doit être trouvé');
    assert.strictEqual(result.article.articleNumber, 'Article 15.8');
    assert.strictEqual(result.article.currentVersion.status, 'EN_VIGUEUR');
    assert.match(result.article.currentVersion.content, /ne peut être renouvelé plus de deux fois/);
  });

  test('Le moteur de recherche doit prioriser une recherche par numéro d’article exact', async () => {
    const searchRes = await LegalService.search('15.8');
    assert.strictEqual(searchRes.total > 0, true);
    assert.strictEqual(searchRes.results[0].title.includes('Article 15.8'), true, 'L’article 15.8 doit être en 1ère position');
    assert.strictEqual(searchRes.results[0].type, 'ARTICLE');
  });

  test('Le moteur de recherche doit retrouver la jurisprudence liée au licenciement économique', async () => {
    const searchRes = await LegalService.search('licenciement économique');
    assert.strictEqual(searchRes.total > 0, true);

    const hasCassation = searchRes.results.some(r => r.type === 'DECISION');
    assert.ok(hasCassation, 'La décision de la Cour de Cassation doit figurer dans les résultats');

    const hasArticle = searchRes.results.some(r => r.type === 'ARTICLE' && r.title.includes('18.15'));
    assert.ok(hasArticle, 'L’article 18.15 du Code du travail doit figurer dans les résultats');
  });

  test('Doit retourner la jurisprudence sociale ivoirienne vérifiée', async () => {
    const jurisprudence = await LegalService.getJurisprudence();
    assert.strictEqual(jurisprudence.length >= 2, true);

    const arret2022 = jurisprudence.find(j => j.decisionNumber === 'Arrêt n° 142/2022');
    assert.ok(arret2022, 'L’arrêt n° 142/2022 doit être indexé');
    assert.strictEqual(arret2022.jurisdiction, 'Cour de Cassation de Côte d’Ivoire — Chambre Sociale');
  });

  test('Doit retourner les conventions de l’OIT ratifiées par la Côte d’Ivoire', async () => {
    const treaties = await LegalService.getInternationalTreaties();
    assert.strictEqual(treaties.length >= 3, true);

    const c087 = treaties.find(t => t.code === 'OIT C087');
    assert.ok(c087, 'La Convention C087 sur la liberté syndicale doit être présente');
    assert.strictEqual(c087.ratificationDateCI, '1960-11-21');
  });
});
