'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, User, HelpCircle, FileText, Scale, ShieldCheck } from 'lucide-react';

export function Header() {
  const pathname = usePathname();

  const navLinks = [
    { label: 'Accueil', href: '/' },
    { label: 'Codes', href: '/codes' },
    { label: 'Lois & Règlements', href: '/lois-reglements' },
    { label: 'Jurisprudence', href: '/jurisprudence' },
    { label: 'Conventions collectives', href: '/conventions-collectives' },
    { label: 'Normes internationales', href: '/normes-internationales' },
    { label: 'Thématiques', href: '/thematiques' },
    { label: 'Actualités', href: '/actualites' },
    { label: 'Ressources', href: '/ressources' },
  ];

  return (
    <header className="border-b border-[#DDE1DC] bg-[#FFFFFF] sticky top-0 z-50">
      {/* Bandeau d'avertissement institutionnel */}
      <div className="bg-[#173F35] text-[#F8F7F2] text-xs py-1.5 px-4 font-sans tracking-wide">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-[#B67D42]" />
            <span>Plateforme indépendante d’information juridique — République de Côte d’Ivoire</span>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <Link href="/aide" className="text-[#F8F7F2] hover:text-[#FFFFFF] hover:underline flex items-center gap-1">
              <HelpCircle className="w-3 h-3" />
              <span>Aide</span>
            </Link>
            <span className="text-[#315B4C]">|</span>
            <Link href="/contact" className="text-[#F8F7F2] hover:text-[#FFFFFF] hover:underline">
              Contact
            </Link>
          </div>
        </div>
      </div>

      {/* En-tête principal */}
      <div className="container mx-auto py-3.5 px-4 flex justify-between items-center">
        <div className="flex items-baseline gap-3">
          <Link href="/" className="group flex items-baseline gap-1 text-decoration-none">
            <span className="font-serif text-2xl font-bold tracking-tight text-[#173F35]">
              socialeg<span className="text-[#B67D42]">.</span>
            </span>
          </Link>
          <span className="hidden sm:inline-block text-xs font-sans text-[#66706A] border-l border-[#DDE1DC] pl-3">
            Le droit social ivoirien, accessible à tous.
          </span>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/espace-personnel"
            className="btn btn-secondary btn-sm flex items-center gap-1.5 text-xs text-[#173F35] border border-[#DDE1DC] hover:border-[#173F35]"
          >
            <User className="w-3.5 h-3.5" />
            <span>Espace personnel</span>
          </Link>
        </div>
      </div>

      {/* Barre de navigation principale */}
      <nav className="bg-[#F8F7F2] border-t border-[#DDE1DC] text-xs font-medium overflow-x-auto">
        <div className="container mx-auto flex items-center gap-1 py-1 px-4">
          {navLinks.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-2 whitespace-nowrap transition-colors rounded-[2px] ${
                  isActive
                    ? 'bg-[#173F35] text-[#FFFFFF] font-semibold'
                    : 'text-[#202522] hover:bg-[#EDEBE0] hover:text-[#173F35]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
