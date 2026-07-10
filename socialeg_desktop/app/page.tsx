import React from 'react';
import AppLayout from '@/components/layout/AppLayout';
import HomeSidebar from '@/components/layout/HomeSidebar';
import TopNavBar from '@/components/layout/TopNavBar';

// Sub-components
import HeroIntro from '@/components/ui/HeroIntro';
import HeroBentoGrid from '@/components/ui/HeroBentoGrid';
import LegalNewsTimeline from '@/components/ui/LegalNewsTimeline';
import PremiumToolsGrid from '@/components/ui/PremiumToolsGrid';
import ConversionSection from '@/components/ui/ConversionSection';

// TypeScript Interfaces to simulate backend data structure
export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  isPremium: boolean;
}

export interface Tool {
  id: string;
  title: string;
  iconName: string;
  href: string;
  isBestseller: boolean;
}

export default function HomePage() {
  // We simulate fetching these from Laravel API later
  const mockNews: NewsArticle[] = [];
  const mockTools: Tool[] = [];

  return (
    <AppLayout 
      secondarySidebar={<HomeSidebar />}
      rightSidebar={null} // AUCUNE barre latérale à droite
      maxWidthClass="max-w-[1100px]" // Conteneur centralisé respirant
      bgClass="bg-[#F5F5F7] dark:bg-neutral-950" // Fond gris très clair
    >
      <div className="w-full pb-20 pt-8 animate-in fade-in duration-500 space-y-24">
        
        {/* Navigation horizontale spécifique à l'accueil */}
        <TopNavBar />

        {/* 1. Section Hero (L'accroche) */}
        <HeroIntro />

        {/* 2. Section "À la une" (Bento Grid pleine largeur) */}
        <section className="w-full">
          <HeroBentoGrid />
        </section>

        {/* 3. Section "Dernières publications" (Timeline Centrale centrée max-w-3xl) */}
        <section className="w-full max-w-3xl mx-auto">
          <LegalNewsTimeline />
        </section>

        {/* 4. Section "Outils & Simulateurs" (Grille pleine largeur) */}
        <section className="w-full">
          <PremiumToolsGrid />
        </section>

        {/* 5. Section Conversion & Social Proof */}
        <section className="w-full">
          <ConversionSection />
        </section>
        
      </div>
    </AppLayout>
  );
}
