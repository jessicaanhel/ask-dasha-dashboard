import React, { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { COLORS } from '../../theme/tokens';
import { DashaProvider } from '../../context/DashaContext';
import { DashaWidget } from '../Dasha/DashaWidget';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { Footer } from './Footer';
import { useDocumentHead } from '../../site/useDocumentHead';

export const DashboardLayout: React.FC = () => {
  // Open at first, the same as the prerendered HTML, so the page doesn't jump while loading
  const [collapsed, setCollapsed] = useState(false);
  useDocumentHead();

  // Collapse on phones, the sidebar would take half the screen otherwise
  useEffect(() => {
    if (window.innerWidth < 700) setCollapsed(true);
  }, []);

  return (
    <DashaProvider>
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          background: COLORS.background,
          color: COLORS.textPrimary,
        }}
      >
        <Sidebar collapsed={collapsed} onToggleCollapsed={() => setCollapsed((c) => !c)} />
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
          <TopBar />
          <div style={{ flex: 1, overflow: 'auto', padding: '6px 24px 36px' }}>
            <main>
              <Outlet />
            </main>
            <Footer />
          </div>
        </div>
        <DashaWidget />
      </div>
    </DashaProvider>
  );
};
