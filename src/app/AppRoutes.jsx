import { AnimatePresence } from 'motion/react';
import { Suspense, lazy } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Footer from '@/components/Footer/Footer.jsx';
import Header from '@/components/Header/Header.jsx';
import SpliceTransition from '@/components/SpliceTransition/SpliceTransition.jsx';
import { useRouteScroll } from '@/hooks/useRouteScroll.js';

const routes = [
  { path: '/', Page: lazy(() => import('@/pages/HomePage.jsx')) },
  { path: '/work/:slug', Page: lazy(() => import('@/pages/ProjectPage.jsx')) },
  { path: '*', Page: lazy(() => import('@/pages/NotFoundPage.jsx')) },
];

export default function AppRoutes() {
  const location = useLocation();
  const onPageGone = useRouteScroll();

  return (
    <>
      <Header />
      <AnimatePresence mode="wait" onExitComplete={onPageGone}>
        <SpliceTransition key={location.pathname}>
          <Suspense fallback={<div style={{ minHeight: '100svh' }} />}>
            <main>
              <Routes location={location}>
                {routes.map(({ path, Page }) => (
                  <Route key={path} path={path} element={<Page />} />
                ))}
              </Routes>
            </main>
            <Footer />
          </Suspense>
        </SpliceTransition>
      </AnimatePresence>
    </>
  );
}
