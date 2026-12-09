import React from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../UI/Card';
import { COLORS } from '../../theme/tokens';
import { useLanguage } from '../../i18n/LanguageContext';
import { BLOG_POSTS, PAGE_PATHS } from '../../site/pages';
import { formatPostDate } from './GuidePage';

// All articles, newest first, as cards linking to each article
export const BlogIndex: React.FC = () => {
  const { language, t } = useLanguage();
  const newestFirst = [...BLOG_POSTS].sort((a, b) => b.published.localeCompare(a.published));

  return (
    <div style={{ display: 'grid', gap: 14, maxWidth: 760 }}>
      {newestFirst.map((post) => {
        const page = t.pages[post.id];
        return (
          <Card key={post.id}>
            <article>
              <div style={{ fontSize: 12, color: COLORS.textMuted, marginBottom: 6 }}>
                {formatPostDate(post.published, language)}
              </div>
              <h2 style={{ fontSize: 18, fontWeight: 700, margin: '0 0 8px' }}>
                <Link to={PAGE_PATHS[post.id][language]}>{page.heading}</Link>
              </h2>
              <p style={{ fontSize: 14, lineHeight: 1.6, color: COLORS.textSecondary, margin: 0 }}>
                {page.description}
              </p>
              <Link
                to={PAGE_PATHS[post.id][language]}
                style={{
                  display: 'inline-block',
                  marginTop: 10,
                  fontSize: 13,
                  fontWeight: 700,
                  color: COLORS.accentText,
                }}
              >
                {t.layout.readMore} →
              </Link>
            </article>
          </Card>
        );
      })}
    </div>
  );
};
