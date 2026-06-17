import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { motion } from 'motion/react';
import Header from './components/Header';
import Hero from './components/Hero';
import Block2 from './components/Block2';
import Block3 from './components/Block3';
import RouteSEO from './components/SEO/RouteSEO';
import ScrollToTop from './components/ScrollToTop/ScrollToTop';
import DeferredSection from './components/DeferredSection/DeferredSection';
import './App.css';

const Block4 = lazy(() => import('./components/Block4'));
const Block5 = lazy(() => import('./components/Block5'));
const Block6 = lazy(() => import('./components/Block6'));
const Block7 = lazy(() => import('./components/Block7'));
const Block8 = lazy(() => import('./components/Block8'));
const Block9 = lazy(() => import('./components/Block9'));
const Block10 = lazy(() => import('./components/Block10'));
const Block11 = lazy(() => import('./components/Block11'));
const Block12 = lazy(() => import('./components/Block12'));
const Block13 = lazy(() => import('./components/Block13'));

const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ProjectPage = lazy(() => import('./pages/ProjectPage'));
const TeamPage = lazy(() => import('./pages/TeamPage'));
const TeamMemberPortfolioPage = lazy(() => import('./pages/TeamMemberPortfolioPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const CommercialDevelopmentPage = lazy(() => import('./pages/CommercialDevelopmentPage'));
const WebsitesPage = lazy(() => import('./pages/WebsitesPage'));
const MobileDevelopmentPage = lazy(() => import('./pages/MobileDevelopmentPage'));
const VkMiniAppsPage = lazy(() => import('./pages/VkMiniAppsPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));

const routeFallback = <div style={{ minHeight: '100vh' }} aria-hidden="true" />;

function HomePage() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
    >
      <Header />
      <Hero />
      <Block2 />
      <Block3 />

      <DeferredSection minHeight={760}>
        <Suspense fallback={null}>
          <Block4 />
        </Suspense>
      </DeferredSection>
      <DeferredSection minHeight={360}>
        <Suspense fallback={null}>
          <Block5 />
        </Suspense>
      </DeferredSection>
      <DeferredSection minHeight={720}>
        <Suspense fallback={null}>
          <Block6 />
        </Suspense>
      </DeferredSection>
      <DeferredSection minHeight={620}>
        <Suspense fallback={null}>
          <Block7 />
        </Suspense>
      </DeferredSection>
      <DeferredSection minHeight={280}>
        <Suspense fallback={null}>
          <Block8 />
        </Suspense>
      </DeferredSection>
      <DeferredSection minHeight={680}>
        <Suspense fallback={null}>
          <Block9 />
        </Suspense>
      </DeferredSection>
      <DeferredSection minHeight={480}>
        <Suspense fallback={null}>
          <Block10 />
        </Suspense>
      </DeferredSection>
      <DeferredSection minHeight={680}>
        <Suspense fallback={null}>
          <Block11 />
        </Suspense>
      </DeferredSection>
      <DeferredSection minHeight={520}>
        <Suspense fallback={null}>
          <Block12 />
        </Suspense>
      </DeferredSection>
      <DeferredSection minHeight={420}>
        <Suspense fallback={null}>
          <Block13 />
        </Suspense>
      </DeferredSection>
    </motion.main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <RouteSEO />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects" element={<Suspense fallback={routeFallback}><ProjectsPage /></Suspense>} />
        <Route path="/projects/:id" element={<Suspense fallback={routeFallback}><ProjectPage /></Suspense>} />
        <Route path="/team" element={<Suspense fallback={routeFallback}><TeamPage /></Suspense>} />
        <Route path="/team/:id" element={<Suspense fallback={routeFallback}><TeamMemberPortfolioPage /></Suspense>} />
        <Route path="/about" element={<Suspense fallback={routeFallback}><AboutPage /></Suspense>} />
        <Route path="/services/commercial" element={<Suspense fallback={routeFallback}><CommercialDevelopmentPage /></Suspense>} />
        <Route path="/services/websites" element={<Suspense fallback={routeFallback}><WebsitesPage /></Suspense>} />
        <Route path="/services/mobile" element={<Suspense fallback={routeFallback}><MobileDevelopmentPage /></Suspense>} />
        <Route path="/services/vk-mini-apps" element={<Suspense fallback={routeFallback}><VkMiniAppsPage /></Suspense>} />
        <Route path="/terms" element={<Suspense fallback={routeFallback}><TermsPage /></Suspense>} />
        <Route path="/privacy" element={<Suspense fallback={routeFallback}><PrivacyPage /></Suspense>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
