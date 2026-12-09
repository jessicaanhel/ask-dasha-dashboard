import React from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../UI/Card';
import { COLORS } from '../../theme/tokens';
import { useLanguage } from '../../i18n/LanguageContext';
import { GUIDE_PAGES, PAGE_PATHS, PageId } from '../../site/pages';

interface GuidePageProps {
  id: PageId;
  // The tool for this page (calculator, WOZ lookup); the text goes around it
  children?: React.ReactNode;
}

const textStyle: React.CSSProperties = {
  fontSize: 14,
  lineHeight: 1.7,
  color: COLORS.textSecondary,
  margin: '0 0 10px',
};

const subheadingStyle: React.CSSProperties = {
  fontFamily: "'Manrope', sans-serif",
  fontSize: 17,
  fontWeight: 600,
  margin: '18px 0 8px',
};

/*
 * A page with a short answer on top, the tool in the middle, and the explanation and FAQ below.
 * The text is plain HTML in the prerendered page, so search engines and AI assistants can read it
 * without running the calculator.
 */
export const GuidePage: React.FC<GuidePageProps> = ({ id, children }) => {
  const { language, t } = useLanguage();
  const page = t.pages[id];
  const related = GUIDE_PAGES.filter((other) => other !== id);

  return (
    <div style={{ maxWidth: 1000 }}>
      {page.intro && <p style={{ ...textStyle, fontSize: 15, maxWidth: 760 }}>{page.intro}</p>}

      {children && <div style={{ marginTop: 14 }}>{children}</div>}

      {(page.sections?.length || page.faq?.length) && (
        <Card style={{ marginTop: 20 }}>
          <article style={{ maxWidth: 760 }}>
            {page.sections?.map((section) => (
              <section key={section.heading}>
                <h2 style={subheadingStyle}>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} style={textStyle}>
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}

            {page.faq && page.faq.length > 0 && (
              <section>
                <h2 style={subheadingStyle}>{t.layout.faqTitle}</h2>
                {page.faq.map((item) => (
                  <div key={item.question} style={{ marginBottom: 12 }}>
                    <h3 style={{ fontSize: 14, fontWeight: 700, margin: '0 0 4px' }}>
                      {item.question}
                    </h3>
                    <p style={textStyle}>{item.answer}</p>
                  </div>
                ))}
              </section>
            )}
          </article>
        </Card>
      )}

      {/* Links to the other questions: helps visitors, and helps search engines find every page.
          Not on the main page, which stays just the calculator; its sidebar lists them already. */}
      {id !== 'privacy' && id !== 'home' && (
        <nav aria-label={t.layout.relatedTitle} style={{ marginTop: 20 }}>
          <h2 style={{ ...subheadingStyle, fontSize: 15 }}>{t.layout.relatedTitle}</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {related.map((other) => (
              <Link
                key={other}
                to={PAGE_PATHS[other][language]}
                style={{
                  padding: '7px 12px',
                  borderRadius: 999,
                  border: `1px solid ${COLORS.inputBorder}`,
                  fontSize: 13,
                  fontWeight: 600,
                  color: COLORS.accentText,
                  background: COLORS.surface,
                }}
              >
                {t.pages[other].heading}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </div>
  );
};
