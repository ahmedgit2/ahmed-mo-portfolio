import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { lazy, Suspense, useEffect } from 'react';
import Nav from './components/Nav';
import Home from './components/Home';
import Footer from './components/Footer';
import PageLoader from './sharedComponents/PageLoader';
import { useSeo } from './hooks/useSeo';

// Every page except Home is its own chunk: a visitor who lands on / doesn't
// download 28 demos, the case studies or the contact form up front.
const WorkPage = lazy(() => import('./components/WorkPage'));
const CaseStudy = lazy(() => import('./components/CaseStudy'));
const DemosSection = lazy(() => import('./components/DemosSection'));
const Experience = lazy(() => import('./components/Experience'));
const Skills = lazy(() => import('./components/Skills'));
const Contact = lazy(() => import('./components/Contact'));
import NextSection from './components/NextSection';

// Routed page content doesn't auto-scroll to the top like a fresh page load
// would — without this, navigating from the bottom of one page lands you
// mid-scroll on the next.
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  useSeo();
  return (
    <>
      <ScrollToTop />
      <Nav />
      <main>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/work" element={<WorkPage />} />
            <Route path="/work/:slug" element={<CaseStudy />} />
            <Route path="/demos" element={<DemosSection />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
        <NextSection />
      </main>
      <Footer />
    </>
  );
}
