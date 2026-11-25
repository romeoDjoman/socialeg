import React from 'react';
import Link from 'next/link';
import { Header } from '@/components/ui/Header';
import { Footer } from '@/components/ui/Footer';
import { LegalSearchBar } from '@/components/ui/LegalSearchBar';
import { LegalStatusBadge } from '@/components/ui/LegalStatusBadge';
import {
  BookOpen,
  Scale,
  FileText,
  Globe,
  Briefcase,
  Users,
  ChevronRight,
  ShieldCheck,
  Calendar,
  Building,
  ArrowRight
} from 'lucide-react';
import { LegalService } from '@/server/services/legal-service';

export default async function HomePage() {
  const codes = await LegalService.getDocuments('CODE');
  const jurisprudence = await LegalService.getJurisprudence(3);
  const thematics = await LegalService.getThematics();

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F2]">
      <Header />

      {/* Zone de recherche principale (Hero documentaire sobre) */}
      <section className="bg-[#F8F7F2] border-b border-[#DDE1DC] py-12 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#173F35] tracking-tight mb-2">
            Accédez au droit social ivoirien
          </h1>
          <p className="font-sans text-sm sm:text-base text-[#66706A] mb-8 max-w-2xl mx-auto">
            Recherchez les textes, articles, conventions et décisions de justice qui encadrent les relations de travail et la protection sociale en République de Côte d’Ivoire.
          </p>

          <LegalSearchBar />
        </div>
      </section>

      {/* Section des Corpus Juridiques (Répertoire éditorial structuré) */}
      <section className="py-12 px-4 bg-[#FFFFFF] border-b border-[#DDE1DC]">
        <div className="container mx-auto">
          <div className="flex justify-between items-baseline mb-6 border-b border-[#DDE1DC] pb-3">
            <h2 className="font-serif text-2xl font-bold text-[#173F35]">
              Les corpus juridiques
            </h2>
            <span className="text-xs text-[#66706A] font-sans">
              Documentation officielle vérifiée
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* 1. Code du travail */}
            <Link
              href="/codes/code-du-travail-2015"
              className="legal-card flex items-start justify-between p-5 hover:bg-[#F8F7F2] transition-colors border border-[#DDE1DC] rounded-[3px] group"
            >
              <div className="pr-4">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-serif text-lg font-bold text-[#173F35] group-hover:underline">
                    Code du travail
                  </h3>
                  <LegalStatusBadge status="EN_VIGUEUR" />
                </div>
                <p className="text-xs text-[#66706A] mb-2 font-sans">
                  Loi n° 2015-532 du 20 juillet 2015 — Relations individuelles et collectives
                </p>
                <div className="text-xs text-[#202522] leading-relaxed">
                  Contrats (CDD, CDI), rémunération, durée légale de 40h, congés payés, rupture et inspection du travail.
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-[#66706A] group-hover:text-[#173F35] shrink-0 mt-1" />
            </Link>

            {/* 2. Code de prévoyance sociale */}
            <Link
              href="/codes/code-de-prevoyance-sociale-1999"
              className="legal-card flex items-start justify-between p-5 hover:bg-[#F8F7F2] transition-colors border border-[#DDE1DC] rounded-[3px] group"
            >
              <div className="pr-4">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-serif text-lg font-bold text-[#173F35] group-hover:underline">
                    Code de prévoyance sociale
                  </h3>
                  <LegalStatusBadge status="EN_VIGUEUR" />
                </div>
                <p className="text-xs text-[#66706A] mb-2 font-sans">
                  Loi n° 99-477 modifiée — Cotisations, prestations et sécurité sociale
                </p>
                <div className="text-xs text-[#202522] leading-relaxed">
                  Immatriculation CNPS sous huitaine, cotisations, prestations familiales, accidents du travail et retraite.
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-[#66706A] group-hover:text-[#173F35] shrink-0 mt-1" />
            </Link>

            {/* 3. Lois et règlements */}
            <Link
              href="/lois-reglements"
              className="legal-card flex items-start justify-between p-5 hover:bg-[#F8F7F2] transition-colors border border-[#DDE1DC] rounded-[3px] group"
            >
              <div className="pr-4">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-serif text-lg font-bold text-[#173F35] group-hover:underline">
                    Lois et règlements
                  </h3>
                  <span className="text-[11px] bg-[#EDEBE0] text-[#173F35] font-semibold px-2 py-0.5 rounded-[2px]">
                    Actes d'application
                  </span>
                </div>
                <p className="text-xs text-[#66706A] mb-2 font-sans">
                  Lois, ordonnances, décrets d'application et arrêtés ministériels
                </p>
                <div className="text-xs text-[#202522] leading-relaxed">
                  Décrets pris en Conseil des Ministres, arrêtés de salaires minima, télétravail et hygiène.
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-[#66706A] group-hover:text-[#173F35] shrink-0 mt-1" />
            </Link>

            {/* 4. Jurisprudence sociale */}
            <Link
              href="/jurisprudence"
              className="legal-card flex items-start justify-between p-5 hover:bg-[#F8F7F2] transition-colors border border-[#DDE1DC] rounded-[3px] group"
            >
              <div className="pr-4">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-serif text-lg font-bold text-[#173F35] group-hover:underline">
                    Jurisprudence sociale
                  </h3>
                  <span className="text-[11px] bg-[#EDEBE0] text-[#173F35] font-semibold px-2 py-0.5 rounded-[2px]">
                    Décisions analysées
                  </span>
                </div>
                <p className="text-xs text-[#66706A] mb-2 font-sans">
                  Arrêts de la Cour de Cassation et jugements des Tribunaux du Travail
                </p>
                <div className="text-xs text-[#202522] leading-relaxed">
                  Contentieux du licenciement abusif, requalification de CDD, conciliation préalable et préavis.
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-[#66706A] group-hover:text-[#173F35] shrink-0 mt-1" />
            </Link>

            {/* 5. Conventions collectives */}
            <Link
              href="/conventions-collectives"
              className="legal-card flex items-start justify-between p-5 hover:bg-[#F8F7F2] transition-colors border border-[#DDE1DC] rounded-[3px] group"
            >
              <div className="pr-4">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-serif text-lg font-bold text-[#173F35] group-hover:underline">
                    Conventions collectives
                  </h3>
                  <LegalStatusBadge status="EN_VIGUEUR" />
                </div>
                <p className="text-xs text-[#66706A] mb-2 font-sans">
                  Convention interprofessionnelle et accords de branches sectorielles
                </p>
                <div className="text-xs text-[#202522] leading-relaxed">
                  Grilles de salaires catégoriels, indemnités de licenciement conventionnelles et congés familiaux.
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-[#66706A] group-hover:text-[#173F35] shrink-0 mt-1" />
            </Link>

            {/* 6. Normes internationales (OIT) */}
            <Link
              href="/normes-internationales"
              className="legal-card flex items-start justify-between p-5 hover:bg-[#F8F7F2] transition-colors border border-[#DDE1DC] rounded-[3px] group"
            >
              <div className="pr-4">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-serif text-lg font-bold text-[#173F35] group-hover:underline">
                    Normes internationales (OIT)
                  </h3>
                  <span className="text-[11px] bg-[#EDEBE0] text-[#173F35] font-semibold px-2 py-0.5 rounded-[2px]">
                    Ratifiées par la CI
                  </span>
                </div>
                <p className="text-xs text-[#66706A] mb-2 font-sans">
                  Conventions fondamentales de l'OIT et instruments régionaux applicables
                </p>
                <div className="text-xs text-[#202522] leading-relaxed">
                  Liberté syndicale (C087), négociation collective (C098), âge minimum (C138) et discrimination.
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-[#66706A] group-hover:text-[#173F35] shrink-0 mt-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section Parcours Orientés (Employeurs / Salariés) */}
      <section className="py-12 px-4 bg-[#F8F7F2] border-b border-[#DDE1DC]">
        <div className="container mx-auto">
          <div className="mb-6 border-b border-[#DDE1DC] pb-3">
            <h2 className="font-serif text-2xl font-bold text-[#173F35]">
              Parcours guidés par profil
            </h2>
            <p className="text-xs text-[#66706A] font-sans">
              Accédez directement aux ressources et obligations adaptées à votre situation pratique.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Profil 1 : Employeurs et RH */}
            <div className="bg-[#FFFFFF] border-2 border-[#DDE1DC] rounded-[3px] p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Building className="w-5 h-5 text-[#173F35]" />
                  <h3 className="font-serif text-xl font-bold text-[#173F35]">
                    Employeurs et professionnels RH
                  </h3>
                </div>
                <p className="text-xs text-[#66706A] mb-4 font-sans">
                  Sécurisez vos pratiques contractuelles et veillez à la stricte conformité réglementaire de votre entreprise.
                </p>
                <ul className="space-y-2 text-xs text-[#202522] mb-6 font-sans">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#B67D42] rounded-full"></span>
                    <span>Rédiger et renouveler un CDD sans risque de requalification (Art. 15.8)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#B67D42] rounded-full"></span>
                    <span>Déclarer et immatriculer vos salariés à la CNPS sous huitaine (Art. 12 CPS)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#B67D42] rounded-full"></span>
                    <span>Mettre en œuvre la conciliation préalable lors d'un licenciement économique</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#B67D42] rounded-full"></span>
                    <span>Appliquer la grille salariale de la Convention Collective Interprofessionnelle</span>
                  </li>
                </ul>
              </div>
              <Link
                href="/employeurs"
                className="btn btn-primary text-xs self-start flex items-center gap-2"
              >
                <span>Accéder au guide Employeurs & RH</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Profil 2 : Salariés et Assurés sociaux */}
            <div className="bg-[#FFFFFF] border-2 border-[#DDE1DC] rounded-[3px] p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Users className="w-5 h-5 text-[#173F35]" />
                  <h3 className="font-serif text-xl font-bold text-[#173F35]">
                    Salariés et assurés sociaux
                  </h3>
                </div>
                <p className="text-xs text-[#66706A] mb-4 font-sans">
                  Comprenez vos droits, vérifiez vos décomptes et accédez aux prestations sociales prévues par la loi.
                </p>
                <ul className="space-y-2 text-xs text-[#202522] mb-6 font-sans">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#173F35] rounded-full"></span>
                    <span>Calculer l'acquisition de vos congés payés (2,2 jours ouvrables par mois)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#173F35] rounded-full"></span>
                    <span>Bénéficier des 14 semaines d'indemnités journalières de maternité CNPS</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#173F35] rounded-full"></span>
                    <span>Vérifier la validité des motifs de votre rupture de contrat de travail</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#173F35] rounded-full"></span>
                    <span>Comprendre les conditions d'ouverture de vos droits à la pension de retraite</span>
                  </li>
                </ul>
              </div>
              <Link
                href="/salaries"
                className="btn btn-secondary text-xs self-start flex items-center gap-2 border border-[#DDE1DC]"
              >
                <span>Consulter vos droits Salariés & Assurés</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section Actualités Juridiques & Évolutions Récentes */}
      <section className="py-12 px-4 bg-[#FFFFFF]">
        <div className="container mx-auto">
          <div className="flex justify-between items-baseline mb-6 border-b border-[#DDE1DC] pb-3">
            <h2 className="font-serif text-2xl font-bold text-[#173F35]">
              Dernières évolutions et actualités juridiques
            </h2>
            <Link href="/actualites" className="text-xs text-[#173F35] hover:underline flex items-center gap-1 font-semibold">
              <span>Toute la veille juridique</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-3">
            <div className="border border-[#DDE1DC] p-4 rounded-[2px] bg-[#FFFFFF] hover:border-[#173F35] transition-colors">
              <div className="flex items-center gap-3 text-xs text-[#66706A] mb-1.5">
                <span className="font-semibold text-[#173F35] uppercase tracking-wide">Décret d'application</span>
                <span>•</span>
                <span>JORCI n° 2 du 6 janvier 2022</span>
                <span>•</span>
                <span className="text-[#13543A] font-semibold">En vigueur</span>
              </div>
              <h3 className="font-serif text-base font-semibold text-[#173F35] mb-1">
                <Link href="/textes/decret-teletravail-2021" className="hover:underline">
                  Décret n° 2021-912 fixant les modalités d’application du télétravail en Côte d’Ivoire
                </Link>
              </h3>
              <p className="text-xs text-[#202522]">
                Fixe l'encadrement juridique du travail à distance, la prise en charge des coûts d'équipements et d'électricité, et les garanties d'hygiène et de sécurité.
              </p>
            </div>

            <div className="border border-[#DDE1DC] p-4 rounded-[2px] bg-[#FFFFFF] hover:border-[#173F35] transition-colors">
              <div className="flex items-center gap-3 text-xs text-[#66706A] mb-1.5">
                <span className="font-semibold text-[#8A5200] uppercase tracking-wide">Jurisprudence Cassation</span>
                <span>•</span>
                <span>Arrêt n° 142/2022 du 14 avril 2022</span>
                <span>•</span>
                <span className="text-[#173F35] font-semibold">Chambre Sociale</span>
              </div>
              <h3 className="font-serif text-base font-semibold text-[#173F35] mb-1">
                <Link href="/jurisprudence/arret-cour-cassation-sociale-2022-142" className="hover:underline">
                  Licenciement économique : nullité du licenciement en l'absence de tentative de conciliation préalable
                </Link>
              </h3>
              <p className="text-xs text-[#202522]">
                La Cour de Cassation réaffirme la nullité d'ordre public de tout licenciement collectif notifié sans respecter le délai de 15 jours de l'Inspection du Travail.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
