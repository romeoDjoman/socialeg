import React from 'react';

export default function DocumentLoading() {
  return (
    <div className="w-full max-w-[800px] animate-pulse">
      <div className="h-6 w-32 bg-neutral-200 dark:bg-neutral-800 rounded mb-4"></div>
      <div className="h-12 w-3/4 bg-neutral-200 dark:bg-neutral-800 rounded mb-8"></div>
      
      <div className="space-y-4 mb-12">
        <div className="h-4 w-full bg-neutral-200 dark:bg-neutral-800 rounded"></div>
        <div className="h-4 w-full bg-neutral-200 dark:bg-neutral-800 rounded"></div>
        <div className="h-4 w-5/6 bg-neutral-200 dark:bg-neutral-800 rounded"></div>
      </div>
      
      <div className="space-y-8">
        {[1, 2, 3].map((i) => (
          <div key={i}>
            <div className="h-8 w-1/2 bg-neutral-200 dark:bg-neutral-800 rounded mb-4"></div>
            <div className="space-y-3">
              <div className="h-4 w-full bg-neutral-200 dark:bg-neutral-800 rounded"></div>
              <div className="h-4 w-full bg-neutral-200 dark:bg-neutral-800 rounded"></div>
              <div className="h-4 w-4/5 bg-neutral-200 dark:bg-neutral-800 rounded"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
