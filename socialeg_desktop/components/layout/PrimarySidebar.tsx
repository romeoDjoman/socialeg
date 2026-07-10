"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Home, BookOpen, BarChart2, Hammer, Scale, Newspaper, FolderHeart, LogIn, UserPlus, Crown } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { cn } from '@/lib/utils';

export default function PrimarySidebar() {
  const pathname = usePathname();
  
  return (
    <aside className="hidden md:flex w-[80px] h-full flex-col items-center py-6 border-r border-sidebar-border bg-sidebar flex-shrink-0 z-20">
      {/* Logo */}
      <Link href="/" className="mb-8 flex items-center justify-center p-2 rounded-xl bg-primary-500 text-white hover:bg-primary-600 transition-colors">
        <Scale size={28} strokeWidth={2.5} />
      </Link>

      {/* Search trigger */}
      <button 
        className="mb-8 flex flex-col items-center gap-1 text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
        aria-label="Recherche"
      >
        <div className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10">
          <Search size={22} />
        </div>
        <div className="flex gap-0.5 text-[10px] font-medium border border-neutral-200 dark:border-neutral-800 rounded px-1.5 py-0.5 bg-neutral-50 dark:bg-neutral-900">
          <span>⌘</span><span>K</span>
        </div>
      </button>

      {/* Navigation Icons */}
      <nav className="flex-1 flex flex-col items-center gap-4 w-full overflow-y-auto custom-scrollbar pb-4">
        <NavItem icon={<Home size={22} />} label="Accueil" href="/" active={pathname === '/'} />
        <NavItem icon={<BookOpen size={22} />} label="Ressources" href="/ressources" active={pathname.startsWith('/ressources')} />
        <NavItem icon={<Newspaper size={22} />} label="Actualités" href="/actualites" active={pathname.startsWith('/actualites')} />
        <NavItem icon={<BarChart2 size={22} />} label="Analyses" href="/analyses" active={pathname.startsWith('/analyses') || pathname.startsWith('/experts')} />
        <NavItem icon={<Hammer size={22} />} label="Outils" href="/outils" active={pathname.startsWith('/outils')} />
        <div className="w-8 h-[1px] bg-neutral-200 dark:bg-neutral-800 my-2"></div>
        <NavItem icon={<FolderHeart size={22} />} label="Ma Boîte" href="/ma-boite" active={pathname.startsWith('/ma-boite')} />
      </nav>

      {/* Auth / Pro Icons (Bottom) */}
      <div className="mt-auto flex flex-col items-center gap-4 mb-4">
        <NavItem icon={<LogIn size={22} />} label="Connexion" href="/login" active={pathname === '/login'} />
        <NavItem icon={<UserPlus size={22} />} label="Inscription" href="/register" active={pathname === '/register'} />
        <Link href="/pricing" className="group flex flex-col items-center w-full relative" title="S'abonner PRO">
          <div className="w-12 h-12 flex items-center justify-center rounded-xl transition-all duration-200 bg-primary-50 text-primary-600 hover:bg-primary-100 dark:bg-primary-900/40 dark:text-primary-400 dark:hover:bg-primary-900/60 shadow-sm border border-primary-100 dark:border-primary-800/50">
            <Crown size={22} />
          </div>
        </Link>
      </div>

      {/* Theme Toggle */}
      <div className="">
        <ThemeToggle />
      </div>
    </aside>
  );
}

function NavItem({ icon, label, href, active }: { icon: React.ReactNode; label: string; href: string; active?: boolean }) {
  return (
    <Link href={href} className="group flex flex-col items-center w-full relative">
      <div className={cn(
        "w-12 h-12 flex items-center justify-center rounded-xl transition-all duration-200",
        active 
          ? "bg-primary-50 text-primary-500 dark:bg-sidebar-active dark:text-primary-400" 
          : "text-neutral-500 hover:bg-black/5 hover:text-neutral-900 dark:hover:bg-white/10 dark:hover:text-white"
      )}>
        {icon}
      </div>
      <span className="text-[10px] font-medium mt-1 text-neutral-500 dark:text-neutral-400 opacity-0 group-hover:opacity-100 transition-opacity absolute -bottom-4 whitespace-nowrap">
        {label}
      </span>
      {active && (
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-primary-500 rounded-r-full" />
      )}
    </Link>
  );
}
