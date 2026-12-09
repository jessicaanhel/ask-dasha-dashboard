import React from 'react';
import { Card } from '../components/UI/Card';
import { DashaAvatar } from '../components/Dasha/DashaAvatar';
import { DashaChat } from '../components/Dasha/DashaChat';
import { useDasha } from '../context/DashaContext';
import { COLORS } from '../theme/tokens';
import { useTexts } from '../i18n/LanguageContext';

export const Dasha: React.FC = () => {
  const { streaming } = useDasha();
  const t = useTexts();

  return (
    <div
      style={{ display: 'flex', flexWrap: 'wrap', gap: 20, maxWidth: 1000, alignItems: 'start' }}
    >
      <Card style={{ textAlign: 'center', padding: 28, flex: '1 1 240px' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
          <DashaAvatar size={420} talking={streaming} fullBody />
        </div>
        <div style={{ fontFamily: "'Manrope', sans-serif", fontWeight: 700, fontSize: 20 }}>
          Dasha
        </div>
        <div style={{ fontSize: 13, color: COLORS.textMuted, marginTop: 6, lineHeight: 1.6 }}>
          {t.dasha.pageIntro}
        </div>
        <div style={{ fontSize: 11, color: COLORS.textMuted, marginTop: 14 }}>
          {t.dasha.pageFooter}
        </div>
      </Card>

      <Card style={{ height: 'min(640px, calc(100vh - 160px))', flex: '2 1 380px', minWidth: 0 }}>
        <DashaChat />
      </Card>
    </div>
  );
};

export default Dasha;
