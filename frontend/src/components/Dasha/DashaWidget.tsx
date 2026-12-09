import React from 'react';
import { useDasha } from '../../context/DashaContext';
import { COLORS, RADIUS } from '../../theme/tokens';
import { DashaAvatar } from './DashaAvatar';
import { DashaChat } from './DashaChat';
import { useLanguage } from '../../i18n/LanguageContext';

// Height of the standing Dasha in the corner, in px
const FIGURE_HEIGHT = 300;
// Her width follows from the drawing's 120×260 proportions
const FIGURE_WIDTH = Math.round(FIGURE_HEIGHT * (120 / 260));

// Floating Dasha in the corner of every page; opens a small chat panel
export const DashaWidget: React.FC = () => {
  const { widgetOpen, setWidgetOpen, streaming } = useDasha();
  const { pageId, t } = useLanguage();

  // The Dasha page already shows the full chat
  if (pageId === 'dasha') return null;

  return (
    <div style={{ position: 'fixed', right: 20, bottom: 20, zIndex: 1000 }}>
      {widgetOpen && (
        <div
          role="dialog"
          aria-label={t.dasha.chatLabel}
          style={{
            position: 'absolute',
            // Opens to the left of the standing Dasha; above her it wouldn't fit on most screens
            right: FIGURE_WIDTH + 10,
            bottom: 0,
            width: 340,
            maxWidth: `calc(100vw - ${FIGURE_WIDTH + 50}px)`,
            height: 460,
            // 40px = the widget's 20px offset from the bottom plus some room at the top
            maxHeight: 'calc(100vh - 40px)',
            display: 'flex',
            flexDirection: 'column',
            background: COLORS.surface,
            border: `1px solid ${COLORS.border}`,
            borderRadius: RADIUS.card,
            boxShadow: '0 18px 50px rgba(0,0,0,0.28)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '12px 14px',
              borderBottom: `1px solid ${COLORS.border}`,
            }}
          >
            <DashaAvatar size={36} talking={streaming} />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 14 }}>Dasha</div>
              <div style={{ fontSize: 11, color: COLORS.textMuted }}>
                {streaming ? t.dasha.typing : t.dasha.subtitle}
              </div>
            </div>
            <button
              onClick={() => setWidgetOpen(false)}
              aria-label={t.dasha.closeChat}
              style={{
                background: 'transparent',
                border: 'none',
                color: COLORS.textSecondary,
                fontSize: 20,
                cursor: 'pointer',
                lineHeight: 1,
              }}
            >
              ×
            </button>
          </div>
          <div style={{ flex: 1, minHeight: 0 }}>
            <DashaChat compact />
          </div>
        </div>
      )}

      <button
        onClick={() => setWidgetOpen(!widgetOpen)}
        aria-label={widgetOpen ? t.dasha.close : t.dasha.open}
        title={t.dasha.open}
        style={{
          padding: 0,
          border: 'none',
          background: 'transparent',
          // drop-shadow follows her outline; a box-shadow would draw a rectangle
          filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.25))',
          cursor: 'pointer',
        }}
      >
        <DashaAvatar size={FIGURE_HEIGHT} talking={streaming} fullBody />
      </button>
    </div>
  );
};
