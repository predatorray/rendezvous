import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import HomePage from './pages/HomePage';
import MeetingPage from './pages/MeetingPage';
import DemoPage from './pages/DemoPage';
import { useT } from './i18n/useLangContext';

export default function App() {
  const { pathname } = useLocation();
  const t = useT();

  // The descriptive title is for search results; meeting tabs keep the short one.
  useEffect(() => {
    document.title = pathname === '/' ? t.seo_title : 'Rendezvous';
  }, [pathname, t]);

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/demo" element={<DemoPage />} />
      <Route path="/m/:code" element={<MeetingPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
