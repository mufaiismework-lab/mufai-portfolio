import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { PageMeta } from './components/PageMeta';
import { HomePage } from './pages/HomePage';

const WorkPage = lazy(() => import('./pages/WorkPage').then((m) => ({ default: m.WorkPage })));
const ProjectDetailPage = lazy(() =>
  import('./pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage }))
);
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ExpertisePage = lazy(() =>
  import('./pages/ExpertisePage').then((m) => ({ default: m.ExpertisePage }))
);
const ExperiencePage = lazy(() =>
  import('./pages/ExperiencePage').then((m) => ({ default: m.ExperiencePage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function RouteFallback() {
  return (
    <div className="min-h-[60vh] bg-[#F2EFE8]" aria-busy="true" />
  );
}

function NotFoundPage() {
  const { copy } = useLanguage();
  return (
    <>
      <PageMeta
        title={copy.notFound.metaTitle}
        description={copy.notFound.metaDescription}
      />
      <section className="py-24 md:py-32">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 text-center space-y-6">
          <p className="text-xs font-medium text-[#5E5E5E]">{copy.notFound.codeLabel}</p>
          <h1 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-[#202020]">
            {copy.notFound.title}
          </h1>
          <p className="text-sm md:text-base text-[#202020]/75 max-w-md mx-auto">
            {copy.notFound.body}
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium bg-[#202020] text-[#FFFFFF] hover:bg-[#4656C8] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{copy.notFound.backHome}</span>
            </Link>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium border border-[#202020]/25 bg-[#FFFFFF] text-[#202020] hover:border-[#202020] transition-colors"
            >
              <span>{copy.notFound.exploreWork}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-[#F2EFE8] text-[#202020]">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#202020] focus:text-[#FFFFFF] focus:text-sm"
          >
            Skip to main content
          </a>

          <Navbar />

          <main id="main-content" className="flex-1">
            <Suspense fallback={<RouteFallback />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/work" element={<WorkPage />} />
                <Route path="/work/:slug" element={<ProjectDetailPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/expertise" element={<ExpertisePage />} />
                <Route path="/experience" element={<ExperiencePage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </main>

          <Footer />
        </div>
      </BrowserRouter>
    </LanguageProvider>
  );
}
