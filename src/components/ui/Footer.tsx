import React from 'react';
import Link from 'next/link';
import { ShieldCheck, AlertCircle, ExternalLink } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#173F35] text-[#F8F7F2] mt-auto border-t-2 border-[#B67D42] text-xs font-sans">
      <div className="container mx-auto py-10 px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-[#315B4C]">
          {/* Col 1 : Identité et Mission */}
          <div>
            <div className="font-serif text-2xl font-bold text-[#FFFFFF] tracking-tight mb-2">
              socialeg<span className="text-[#B67D42]">.</span>
            </div>
            <p className="text-[#EDEBE0] text-xs leading-relaxed mb-4">
              Plateforme indépendante de référence pour l’information et la documentation juridique relative au droit social en République de Côte d’Ivoire.
            </p>
            <div className="flex items-center gap-1.5 text-[11px] text-[#B67D42]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Données authentiques et vérifiées</span>
            </div>
          </div>

          {/* Col 2 : Corpus Juridiques */}
          <div>
            <h4 className="font-serif text-sm font-semibold text-[#FFFFFF] mb-3 uppercase tracking-wider">
              Corpus documentaires
            </h4>
            <ul className="space-y-2 text-[#EDEBE0]">
              <li><Link href="/codes/code-du-travail-2015" className="hover:text-[#FFFFFF] hover:underline">Code du travail (Loi 2015-532)</Link></li>
              <li><Link href="/codes/code-de-prevoyance-sociale-1999" className="hover:text-[#FFFFFF] hover:underline">Code de prévoyance sociale</Link></li>
              <li><Link href="/lois-reglements" className="hover:text-[#FFFFFF] hover:underline">Lois, décrets et ordonnances</Link></li>
              <li><Link href="/conventions-collectives" className="hover:text-[#FFFFFF] hover:underline">Convention interprofessionnelle</Link></li>
              <li><Link href="/jurisprudence" className="hover:text-[#FFFFFF] hover:underline">Jurisprudence sociale (Cour de Cassation)</Link></li>
              <li><Link href="/normes-internationales" className="hover:text-[#FFFFFF] hover:underline">Conventions OIT ratifiées</Link></li>
            </ul>
          </div>

          {/* Col 3 : Sources & Méthodologie */}
          <div>
            <h4 className="font-serif text-sm font-semibold text-[#FFFFFF] mb-3 uppercase tracking-wider">
              Sources & Transparence
            </h4>
            <ul className="space-y-2 text-[#EDEBE0]">
              <li><Link href="/sources" className="hover:text-[#FFFFFF] hover:underline">Inventaire des sources officielles</Link></li>
              <li><Link href="/methodologie" className="hover:text-[#FFFFFF] hover:underline">Méthode de consolidation juridique</Link></li>
              <li><Link href="/glossaire" className="hover:text-[#FFFFFF] hover:underline">Glossaire des termes sociaux</Link></li>
              <li><Link href="/aide" className="hover:text-[#FFFFFF] hover:underline">Guide d'aide à la recherche</Link></li>
              <li>
                <Link href="/contact?sujet=erreur" className="text-[#B67D42] hover:underline flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>Signaler une coquille ou une erreur</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4 : Sources Institutionnelles de Côte d'Ivoire */}
          <div>
            <h4 className="font-serif text-sm font-semibold text-[#FFFFFF] mb-3 uppercase tracking-wider">
              Institutions de référence
            </h4>
            <ul className="space-y-2 text-[#EDEBE0] text-[11px]">
              <li>
                <a href="https://sgg.gouv.ci" target="_blank" rel="noopener noreferrer" className="hover:text-[#FFFFFF] hover:underline flex items-center justify-between">
                  <span>Journal Officiel (SGG CI)</span>
                  <ExternalLink className="w-3 h-3 text-[#B67D42]" />
                </a>
              </li>
              <li>
                <a href="https://www.cnps.ci" target="_blank" rel="noopener noreferrer" className="hover:text-[#FFFFFF] hover:underline flex items-center justify-between">
                  <span>Caisse Nationale de Prévoyance Sociale</span>
                  <ExternalLink className="w-3 h-3 text-[#B67D42]" />
                </a>
              </li>
              <li>
                <a href="https://coursupreme.ci" target="_blank" rel="noopener noreferrer" className="hover:text-[#FFFFFF] hover:underline flex items-center justify-between">
                  <span>Cour de Cassation de Côte d'Ivoire</span>
                  <ExternalLink className="w-3 h-3 text-[#B67D42]" />
                </a>
              </li>
              <li>
                <a href="https://www.ilo.org" target="_blank" rel="noopener noreferrer" className="hover:text-[#FFFFFF] hover:underline flex items-center justify-between">
                  <span>Organisation Internationale du Travail</span>
                  <ExternalLink className="w-3 h-3 text-[#B67D42]" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Ligne inférieure de copyright et conformité */}
        <div className="pt-6 flex flex-col md:flex-row justify-between items-center text-[11px] text-[#EDEBE0] gap-4">
          <div>
            © {new Date().getFullYear()} Socialeg — Le droit social ivoirien, accessible à tous. Plateforme documentaire indépendante.
          </div>
          <div className="flex gap-4">
            <Link href="/a-propos" className="hover:text-[#FFFFFF]">À propos</Link>
            <Link href="/mentions-legales" className="hover:text-[#FFFFFF]">Mentions légales</Link>
            <Link href="/confidentialite" className="hover:text-[#FFFFFF]">Protection des données</Link>
            <span className="text-[#315B4C]">|</span>
            <span className="text-[#EDEBE0]">Conforme WCAG 2.2 niveau AA</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
