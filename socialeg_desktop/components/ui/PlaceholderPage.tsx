import React from 'react';
import { Hammer } from 'lucide-react';

export default function PlaceholderPage({ title, description }: { title: string, description: string }) {
  return (
    <div className="w-full flex-1 flex flex-col items-center justify-center min-h-[60vh] text-center p-8 animate-in fade-in zoom-in-95 duration-500">
      <div className="w-24 h-24 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center mb-6 text-primary-500">
        <Hammer size={48} className="animate-pulse" />
      </div>
      <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-white mb-4">
        {title}
      </h1>
      <p className="text-lg text-neutral-500 dark:text-neutral-400 max-w-md mx-auto leading-relaxed">
        {description}
      </p>
      
      <div className="mt-10 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-500 text-sm font-medium border border-neutral-200 dark:border-neutral-700">
        <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping"></span>
        En cours de développement
      </div>
    </div>
  );
}
