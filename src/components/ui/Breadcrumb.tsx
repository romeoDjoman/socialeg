import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Fil d'Ariane" className="py-2.5 text-xs text-[#66706A]">
      <ol className="flex items-center flex-wrap gap-1.5 list-none">
        <li>
          <Link href="/" className="hover:text-[#173F35] hover:underline">
            Accueil
          </Link>
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <React.Fragment key={index}>
              <li aria-hidden="true">
                <ChevronRight className="w-3 h-3 text-[#DDE1DC]" />
              </li>
              <li>
                {item.href && !isLast ? (
                  <Link href={item.href} className="hover:text-[#173F35] hover:underline">
                    {item.label}
                  </Link>
                ) : (
                  <span className="font-semibold text-[#202522]" aria-current={isLast ? 'page' : undefined}>
                    {item.label}
                  </span>
                )}
              </li>
            </React.Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
