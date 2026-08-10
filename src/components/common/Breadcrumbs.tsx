import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface Props {
  items: BreadcrumbItem[];
  className?: string;
}

export const Breadcrumbs: React.FC<Props> = ({ items, className = '' }) => {
  // Generate BreadcrumbList JSON-LD Schema
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://lms.prashantkumar7906.workers.dev/',
      },
      ...items.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 2,
        name: item.label,
        ...(item.path ? { item: `https://lms.prashantkumar7906.workers.dev${item.path}` } : {}),
      })),
    ],
  };

  return (
    <nav
      aria-label="Breadcrumb"
      className={`flex items-center gap-2 text-xs text-secondary ${className}`}
      style={{ marginBlock: '8px 16px' }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      
      <Link
        to="/"
        className="flex items-center gap-1 hover:text-primary transition-colors"
        style={{ color: 'var(--text-muted)' }}
      >
        <Home size={13} />
        <span>Home</span>
      </Link>

      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <React.Fragment key={index}>
            <ChevronRight size={12} color="var(--text-muted)" />
            {isLast || !item.path ? (
              <span
                style={{
                  color: 'var(--text-primary)',
                  fontWeight: 600,
                  maxWidth: 240,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
                aria-current="page"
              >
                {item.label}
              </span>
            ) : (
              <Link
                to={item.path}
                className="hover:text-primary transition-colors"
                style={{ color: 'var(--text-muted)' }}
              >
                {item.label}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};
