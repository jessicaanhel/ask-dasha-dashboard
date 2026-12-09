import React from 'react';
import { Link, Navigate, Route, Routes } from 'react-router-dom';
import { DashboardLayout } from './components/Layout/DashboardLayout';
import { GuidePage } from './components/Layout/GuidePage';
import { BlogIndex } from './components/Layout/BlogIndex';
import { ApartmentPanel } from './components/Mortgage/ApartmentPanel';
import { NetMonthlyTool } from './components/Mortgage/NetMonthlyTool';
import { ExtraOrSaveTool } from './components/Mortgage/ExtraOrSaveTool';
import Mortgage from './pages/Mortgage';
import Dasha from './pages/Dasha';
import { LanguageProvider, useTexts } from './i18n/LanguageContext';
import { LANGUAGES, PAGE_IDS, PAGE_PATHS, PageId } from './site/pages';

// What each page shows; the texts around it come from GuidePage
const PAGE_ELEMENTS: Record<PageId, React.ReactElement> = {
  home: (
    <GuidePage id="home">
      <Mortgage />
    </GuidePage>
  ),
  annuityVsLinear: (
    <GuidePage id="annuityVsLinear">
      <Mortgage view="annuityVsLinear" />
    </GuidePage>
  ),
  netMonthly: (
    <GuidePage id="netMonthly">
      <NetMonthlyTool />
    </GuidePage>
  ),
  wozHistory: (
    <GuidePage id="wozHistory">
      <ApartmentPanel />
    </GuidePage>
  ),
  extraOrSave: (
    <GuidePage id="extraOrSave">
      <ExtraOrSaveTool />
    </GuidePage>
  ),
  saleProfit: (
    <GuidePage id="saleProfit">
      <Mortgage view="saleProfit" />
    </GuidePage>
  ),
  // Only text: the Dutch mortgage words explained, mainly for expats
  mortgageTerms: <GuidePage id="mortgageTerms" />,
  blog: (
    <GuidePage id="blog">
      <BlogIndex />
    </GuidePage>
  ),
  // Articles are text only; GuidePage adds the date, the tool link and other articles
  postBuyingCosts: <GuidePage id="postBuyingCosts" />,
  postFixedRate: <GuidePage id="postFixedRate" />,
  postTaxRefund: <GuidePage id="postTaxRefund" />,
  dasha: <Dasha />,
  privacy: <GuidePage id="privacy" />,
};

const NotFound: React.FC = () => {
  const t = useTexts();
  return (
    <div style={{ fontSize: 14 }}>
      <p>{t.layout.notFoundText}</p>
      <Link to="/" style={{ textDecoration: 'underline' }}>
        {t.layout.backHome}
      </Link>
    </div>
  );
};

function App() {
  return (
    <LanguageProvider>
      <Routes>
        <Route element={<DashboardLayout />}>
          {PAGE_IDS.flatMap((id) =>
            LANGUAGES.map((language) => (
              <Route
                key={`${id}-${language}`}
                path={PAGE_PATHS[id][language]}
                element={PAGE_ELEMENTS[id]}
              />
            )),
          )}
          {/* Old addresses from before the Dutch and English pages */}
          <Route path="/mortgage" element={<Navigate to="/" replace />} />
          <Route path="/dasha" element={<Navigate to={PAGE_PATHS.dasha.nl} replace />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </LanguageProvider>
  );
}

export default App;
