import React from 'react';
import { ChevronRight } from 'lucide-react';
import { useBreadcrumb } from '../../hooks/useBreadcrumb';
import { useApp } from '../../context/AppContext';
import { useNewsStore } from '../../store/useNewsStore';

export default function Breadcrumb({ className = '', style = {} }) {
  const breadcrumbItems = useBreadcrumb();
  const { activeActivity } = useApp();
  const { setActiveNews } = useNewsStore();

  const handleRootClick = () => {
    if (activeActivity === 'news') {
      setActiveNews(null);
    }
  };

  return (
    <div
      className={`breadcrumbs-bar ${className}`}
      style={{
        padding: '0 16px',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        overflowX: 'auto',
        whiteSpace: 'nowrap',
        ...style
      }}
    >
      {breadcrumbItems.map((item, idx) => {
        const isLast = idx === breadcrumbItems.length - 1;
        const isRoot = idx === 0;

        return (
          <React.Fragment key={idx}>
            {idx > 0 && (
              <ChevronRight
                size={12}
                className="crumb-sep"
                color="var(--text-muted)"
                style={{ flexShrink: 0 }}
              />
            )}
            <span
              className={isRoot ? 'crumb-root' : 'crumb-path'}
              onClick={isRoot ? handleRootClick : undefined}
              style={{
                fontSize: '12px',
                fontWeight: isRoot ? 700 : (isLast ? 600 : 400),
                color: isLast
                  ? 'var(--text-primary)'
                  : (isRoot ? 'var(--accent-color)' : 'var(--text-secondary)'),
                letterSpacing: isRoot ? '0.2px' : 'normal',
                cursor: (isRoot && activeActivity === 'news') ? 'pointer' : 'default'
              }}
            >
              {item.label}
            </span>
          </React.Fragment>
        );
      })}
    </div>
  );
}
