import React from 'react';
import { useLanguage } from '../../i18n/LanguageContext';

export const TopBar: React.FC = () => {
  const { pageId, t } = useLanguage();

  return (
    <div style={{ padding: '26px 36px 20px' }}>
      {/* The page's only <h1>, which search engines read as its main topic */}
      <h1
        style={{
          margin: 0,
          fontSize: 26,
          fontWeight: 600,
          letterSpacing: '-0.01em',
        }}
      >
        {pageId ? t.pages[pageId].heading : t.layout.notFoundTitle}
      </h1>
    </div>
  );
};
