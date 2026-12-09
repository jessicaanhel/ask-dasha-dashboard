import React from 'react';
import { Link } from 'react-router-dom';
import { COLORS } from '../../theme/tokens';
import { useLanguage } from '../../i18n/LanguageContext';
import { PAGE_PATHS } from '../../site/pages';

// The studio that owns the site, shown with the copyright on every page
const STUDIO_URL = 'https://www.1112studio.com/';

// On every page: the "not financial advice" note, privacy, the other language and the copyright
export const Footer: React.FC = () => {
  const { language, pageId, t } = useLanguage();
  const otherLanguage = language === 'nl' ? 'en' : 'nl';

  return (
    <footer
      style={{
        maxWidth: 1000,
        marginTop: 28,
        paddingTop: 16,
        borderTop: `1px solid ${COLORS.border}`,
        fontSize: 12,
        lineHeight: 1.6,
        color: COLORS.textMuted,
      }}
    >
      <p style={{ margin: '0 0 8px', fontWeight: 600, color: COLORS.textSecondary }}>
        {t.layout.footerDisclaimer}
      </p>
      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
        <Link to={PAGE_PATHS.privacy[language]} style={{ textDecoration: 'underline' }}>
          {t.layout.privacy}
        </Link>
        <Link
          to={PAGE_PATHS[pageId ?? 'home'][otherLanguage]}
          hrefLang={otherLanguage}
          style={{ textDecoration: 'underline' }}
        >
          {t.layout.otherLanguage}
        </Link>
        {/* The build year, so the prerendered page and the browser always show the same year */}
        <span style={{ marginLeft: 'auto' }}>
          © {__BUILD_YEAR__}{' '}
          <a
            href={STUDIO_URL}
            target="_blank"
            rel="noopener"
            style={{ textDecoration: 'underline' }}
          >
            1112studio
          </a>
        </span>
      </div>
    </footer>
  );
};
