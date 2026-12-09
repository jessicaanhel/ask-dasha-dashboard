import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { COLORS } from '../../theme/tokens';
import { DashaAvatar } from '../Dasha/DashaAvatar';
import { useLanguage } from '../../i18n/LanguageContext';
import { GUIDE_PAGES, Language, LANGUAGES, PAGE_PATHS, PageId, SITE_NAME } from '../../site/pages';

interface NavItem {
  page: PageId;
  icon: React.ReactNode;
}

const iconProps = {
  width: 18,
  height: 18,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
};

// New tools get a line here and a page in site/pages.ts
const NAV_ITEMS: NavItem[] = [
  {
    page: 'home',
    icon: (
      <svg {...iconProps}>
        <path d="M3 11l9-7 9 7" />
        <path d="M5 10v10h14V10" />
        <path d="M10 20v-5h4v5" />
      </svg>
    ),
  },
  {
    page: 'dasha',
    icon: (
      <svg {...iconProps}>
        <path d="M4 5h16v11H9l-5 4z" />
        <path d="M9 10.5h.01M12 10.5h.01M15 10.5h.01" />
      </svg>
    ),
  },
  {
    page: 'blog',
    icon: (
      <svg {...iconProps}>
        <path d="M5 4h11l3 3v13H5z" />
        <path d="M8 10h8M8 14h8M8 18h5" />
      </svg>
    ),
  },
];

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapsed: () => void;
}

/*
 * NL | EN as real links to the same page in the other language, so search engines can follow
 * them too. When the sidebar is collapsed only the other language shows.
 */
const LanguageSwitch: React.FC<{ collapsed: boolean }> = ({ collapsed }) => {
  const { language, pageId, t } = useLanguage();
  const shown: Language[] = collapsed ? LANGUAGES.filter((code) => code !== language) : LANGUAGES;

  return (
    <nav
      aria-label={t.layout.languageLabel}
      style={{ display: 'flex', gap: 2, margin: '0 18px 12px', alignSelf: 'flex-start' }}
    >
      {shown.map((code) => {
        const active = code === language;
        return (
          <Link
            key={code}
            to={PAGE_PATHS[pageId ?? 'home'][code]}
            hrefLang={code}
            aria-current={active ? 'true' : undefined}
            style={{
              padding: '4px 9px',
              borderRadius: 8,
              fontSize: 12,
              fontWeight: 700,
              background: active ? COLORS.accentSoft : 'transparent',
              color: active ? COLORS.accentText : COLORS.textMuted,
            }}
          >
            {code.toUpperCase()}
          </Link>
        );
      })}
    </nav>
  );
};

export const Sidebar: React.FC<SidebarProps> = ({ collapsed, onToggleCollapsed }) => {
  const { language, t } = useLanguage();

  return (
    <div
      style={{
        width: collapsed ? 72 : 220,
        display: 'flex',
        flexDirection: 'column',
        padding: '24px 0',
        flexShrink: 0,
        background: COLORS.surface,
        borderRight: `1px solid ${COLORS.border}`,
        transition: 'width 0.15s ease',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '0 18px 24px' }}>
        <DashaAvatar size={36} />
        {!collapsed && (
          <div>
            <div style={{ fontWeight: 700, fontSize: 17 }}>{SITE_NAME[language]}</div>
            <div style={{ fontSize: 11, color: COLORS.textMuted }}>{t.layout.tagline}</div>
          </div>
        )}
      </div>

      <nav>
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.page}
            to={PAGE_PATHS[item.page][language]}
            // The home page is "/", which would otherwise count as active on every page
            end
            title={collapsed ? t.pages[item.page].menuLabel : undefined}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              margin: '2px 12px',
              padding: collapsed ? '10px 0' : '10px 14px',
              justifyContent: collapsed ? 'center' : 'flex-start',
              borderRadius: 12,
              fontSize: 14,
              fontWeight: 600,
              color: isActive ? COLORS.accentText : COLORS.textSecondary,
              background: isActive ? COLORS.accentSoft : 'transparent',
            })}
          >
            {item.icon}
            {!collapsed && <span>{t.pages[item.page].menuLabel}</span>}
          </NavLink>
        ))}

        {/* The question pages; hidden when collapsed, the related links on each page still lead there */}
        {!collapsed && (
          <div style={{ margin: '18px 12px 0' }}>
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.04em',
                color: COLORS.textMuted,
                padding: '0 14px 6px',
              }}
            >
              {t.layout.guidesTitle}
            </div>
            {GUIDE_PAGES.map((page) => (
              <NavLink
                key={page}
                to={PAGE_PATHS[page][language]}
                end
                style={({ isActive }) => ({
                  display: 'block',
                  padding: '7px 14px',
                  borderRadius: 10,
                  fontSize: 13,
                  fontWeight: 600,
                  color: isActive ? COLORS.accentText : COLORS.textSecondary,
                  background: isActive ? COLORS.accentSoft : 'transparent',
                })}
              >
                {t.pages[page].menuLabel}
              </NavLink>
            ))}
          </div>
        )}
      </nav>

      <div style={{ marginTop: 'auto' }} />
      <LanguageSwitch collapsed={collapsed} />
      <button
        onClick={onToggleCollapsed}
        style={{
          marginLeft: 20,
          alignSelf: 'flex-start',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          fontSize: 12,
          color: COLORS.textMuted,
          fontFamily: 'inherit',
        }}
      >
        {collapsed ? '»' : t.layout.collapse}
      </button>
    </div>
  );
};
