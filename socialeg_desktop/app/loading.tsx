import React from 'react';
import AppLayout from '@/components/layout/AppLayout';
import HomeSidebar from '@/components/layout/HomeSidebar';
import HomeRightSidebar from '@/components/layout/HomeRightSidebar';

export default function Loading() {
  return (
    <AppLayout 
      secondarySidebar={<HomeSidebar />}
      rightSidebar={<HomeRightSidebar />}
    >
      <div className="w-full pb-16 animate-pulse">
        
        {/* SECTION 1 SKELETON */}
        <div className="w-full bg-neutral-100 dark:bg-neutral-800 rounded-2xl p-5 md:p-6 md:px-8 flex flex-col md:flex-row items-center justify-between mb-10 animate-pulse">
          <div className="flex-1 pr-6">
            <div className="w-24 h-4 bg-neutral-200 dark:bg-neutral-700 rounded mb-2"></div>
            <div className="w-48 h-8 bg-neutral-200 dark:bg-neutral-700 rounded mb-4"></div>
            <div className="w-full max-w-md h-12 bg-neutral-200 dark:bg-neutral-700 rounded"></div>
          </div>
          <div className="hidden md:block w-24 h-24 rounded-full bg-neutral-200 dark:bg-neutral-700 flex-shrink-0"></div>
        </div>

        <div className="w-full max-w-2xl h-10 bg-neutral-200 dark:bg-neutral-800 rounded mb-8"></div>

        <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-5 md:p-6 mb-16 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <div className="w-40 h-6 bg-neutral-200 dark:bg-neutral-800 rounded"></div>
          </div>
          
          <div className="flex flex-col gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex flex-col md:flex-row gap-4 p-3 rounded-xl border border-neutral-100 dark:border-neutral-800 items-start">
                <div className="w-full md:w-32 lg:w-48 h-48 md:h-28 lg:h-32 flex-shrink-0 rounded-lg bg-neutral-200 dark:bg-neutral-800"></div>
                <div className="flex flex-col py-1 flex-1 w-full">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-16 h-4 bg-neutral-200 dark:bg-neutral-800 rounded"></div>
                    <div className="w-24 h-3 bg-neutral-200 dark:bg-neutral-800 rounded"></div>
                  </div>
                  <div className="w-full h-5 bg-neutral-200 dark:bg-neutral-800 rounded mb-1.5"></div>
                  <div className="w-3/4 h-5 bg-neutral-200 dark:bg-neutral-800 rounded mb-3"></div>
                  <div className="w-full h-3 bg-neutral-200 dark:bg-neutral-800 rounded mb-2"></div>
                  <div className="w-2/3 h-3 bg-neutral-200 dark:bg-neutral-800 rounded mb-3"></div>
                  <div className="mt-auto w-24 h-3 bg-neutral-200 dark:bg-neutral-800 rounded"></div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-5 pt-5 border-t border-neutral-100 dark:border-neutral-800 flex justify-center">
             <div className="w-48 h-10 bg-neutral-200 dark:bg-neutral-800 rounded-xl"></div>
          </div>
        </div>

        {/* SECTION: Chiffres Clés SKELETON */}
        <div className="w-64 h-8 bg-neutral-200 dark:bg-neutral-800 rounded mb-6 mt-8"></div>
        <div className="w-full h-[1px] bg-neutral-100 dark:bg-neutral-800 mb-6"></div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-16">
          {[1, 2, 3].map((i) => (
            <div key={i} className={`p-5 rounded-2xl bg-neutral-100 dark:bg-neutral-800/50 flex flex-col justify-center items-center h-28 ${i === 3 ? 'col-span-2 md:col-span-1' : ''}`}>
              <div className="w-20 h-3 bg-neutral-200 dark:bg-neutral-700 rounded mb-3"></div>
              <div className="w-32 h-6 bg-neutral-200 dark:bg-neutral-700 rounded"></div>
            </div>
          ))}
        </div>

        {/* SECTION: Outils Pratiques SKELETON */}
        <div className="w-56 h-8 bg-neutral-200 dark:bg-neutral-800 rounded mb-6"></div>
        <div className="w-full h-[1px] bg-neutral-100 dark:bg-neutral-800 mb-6"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
          {[1, 2].map((i) => (
            <div key={i} className="flex items-start gap-4 p-5 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 h-28">
              <div className="w-10 h-10 rounded-xl bg-neutral-200 dark:bg-neutral-800 flex-shrink-0"></div>
              <div className="w-full flex flex-col">
                <div className="w-1/2 h-5 bg-neutral-200 dark:bg-neutral-800 rounded mb-2"></div>
                <div className="w-full h-4 bg-neutral-200 dark:bg-neutral-800 rounded mb-1"></div>
                <div className="w-3/4 h-4 bg-neutral-200 dark:bg-neutral-800 rounded"></div>
              </div>
            </div>
          ))}
        </div>
        
      </div>
    </AppLayout>
  );
}
