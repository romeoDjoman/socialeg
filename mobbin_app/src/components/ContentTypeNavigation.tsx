import React from 'react';
import Link from 'next/link';

export function ContentTypeNavigation({ platform = 'mobile' }: { platform?: 'mobile' | 'web' | 'sites' }) {
  const items = [
    {
      title: 'Categories',
      href: `/explore/${platform}/app-categories`,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
          <rect x="3" y="10" width="14" height="8" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
          <path d="M5 6H15" stroke="currentColor" strokeWidth="2" />
          <path d="M7 2H13" stroke="currentColor" strokeWidth="2" />
        </svg>
      ),
    },
    {
      title: 'Screens',
      href: `/explore/${platform}/screens`,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
          <rect x="8" y="6" width="8" height="12" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
          <path d="M12 2H4V14" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
        </svg>
      ),
    },
    {
      title: 'UI Elements',
      href: `/explore/${platform}/ui-elements`,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M2 10C2 6.68629 4.68629 4 8 4H12C15.3137 4 18 6.68629 18 10C18 13.3137 15.3137 16 12 16H8C4.68629 16 2 13.3137 2 10Z" stroke="currentColor" strokeWidth="2" />
          <circle cx="12" cy="10" r="3" fill="currentColor" />
        </svg>
      ),
    },
    {
      title: 'Flows',
      href: `/explore/${platform}/flows`,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M4 17C5.65685 17 7 15.6569 7 14C7 12.3431 5.65685 11 4 11C2.34315 11 1 12.3431 1 14C1 15.6569 2.34315 17 4 17Z" fill="currentColor" />
          <path d="M13 3H16H19V6V9H16H13V6V3Z" fill="currentColor" />
          <path d="M4 9V7C4 5.34315 5.34315 4 7 4C8.65685 4 10 5.34315 10 7V13C10 14.6569 11.3431 16 13 16C14.6569 16 16 14.6569 16 13V11" stroke="currentColor" strokeWidth="2" />
        </svg>
      ),
    },
  ];

  return (
    <nav className="grid w-full justify-items-center" aria-label="Content type navigation">
      <div className="grid w-full max-w-[904px] grid-flow-row justify-items-center gap-y-6">
        <h2 className="text-title-3 font-semibold text-text-primary">Browse by category</h2>
        <ul className="grid w-full grid-cols-2 gap-4 sm:grid-cols-4">
          {items.map((item) => (
            <li
              key={item.title}
              className="w-full rounded-16 border border-border-secondary transition-colors duration-150 ease-out hover:border-border-secondary-hover"
            >
              <Link
                href={item.href}
                className="grid grid-cols-[auto_1fr] items-center gap-3 p-2 pr-4 text-body-bold text-text-primary"
              >
                <div className="flex items-center justify-center rounded-12 bg-background-secondary p-[10px] text-text-primary">
                  {item.icon}
                </div>
                <span className="truncate">{item.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

