"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { LogIn, UserPlus, Crown } from 'lucide-react';

export default function TopNavBar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const scrollArea = document.getElementById('main-scroll-area');
    if (!scrollArea) return;

    const handleScroll = () => {
      setScrolled(scrollArea.scrollTop > 10);
    };

    // Initial check
    handleScroll();

    scrollArea.addEventListener('scroll', handleScroll, { passive: true });
    return () => scrollArea.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className="w-full py-4 flex items-center justify-end shrink-0 bg-transparent"
    >
      <div className="flex items-center gap-2">
        <Link 
          href="/login" 
          className="flex items-center gap-1.5 px-2 md:px-3 py-1.5 text-[13px] font-medium text-neutral-600 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
        >
          <LogIn className="w-4 h-4 md:w-3.5 md:h-3.5" />
          <span className="hidden md:inline">Se connecter</span>
        </Link>
        
        <Link 
          href="/register" 
          className="flex items-center gap-1.5 px-2 md:px-3 py-1.5 text-[13px] font-medium text-neutral-600 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
        >
          <UserPlus className="w-4 h-4 md:w-3.5 md:h-3.5" />
          <span className="hidden md:inline">Créer un compte</span>
        </Link>
        
        <div className="w-px h-4 bg-neutral-300 dark:bg-neutral-700 mx-1"></div>
        
        <Link 
          href="/pricing" 
          className="flex items-center gap-1.5 px-3 md:px-4 py-1.5 text-[13px] font-medium text-white bg-primary-600 hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-700 rounded-full transition-colors ml-1 shadow-sm"
        >
          <Crown className="w-4 h-4 md:w-3.5 md:h-3.5" />
          <span className="hidden md:inline">S'abonner PRO</span>
          <span className="md:hidden">PRO</span>
        </Link>
      </div>
    </header>
  );
}
