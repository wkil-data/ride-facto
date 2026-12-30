import { useState, useEffect, lazy, Suspense } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { BrandsSection } from './components/BrandsSection';
import { AboutSection } from './components/AboutSection';
import { LocationSection } from './components/LocationSection';
import { ProcessSection } from './components/ProcessSection';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { MobileActionBar } from './components/MobileActionBar';
import { CookieBanner } from './components/CookieBanner';
import { parsePath, viewPath, routePath, Route, View } from './lib/routes';
import { seoFor, applySeo } from './lib/seo';
import { SITE } from './config/site';
import { useApparition, Halos, Relief } from './components/Ambiance';

const BookingModal = lazy(() => import('./components/BookingModal').then((m) => ({ default: m.BookingModal })));
const ServicesDetailView = lazy(() => import('./components/ServicesDetailView').then((m) => ({ default: m.ServicesDetailView })));
const ContactView = lazy(() => import('./components/ContactView').then((m) => ({ default: m.ContactView })));
const BlogView = lazy(() => import('./components/BlogView').then((m) => ({ default: m.BlogView })));
const ServicePageView = lazy(() => import('./components/ContentViews').then((m) => ({ default: m.ServicePageView })));
const ServiceLinks = lazy(() => import('./components/ContentViews').then((m) => ({ default: m.ServiceLinks })));
const LandingView = lazy(() => import('./components/ContentViews').then((m) => ({ default: m.LandingView })));
const ZoneView = lazy(() => import('./components/ContentViews').then((m) => ({ default: m.ZoneView })));
const FaqView = lazy(() => import('./components/ContentViews').then((m) => ({ default: m.FaqView })));
const GlossaryView = lazy(() => import('./components/ContentViews').then((m) => ({ default: m.GlossaryView })));
const LegalView = lazy(() => import('./components/ContentViews').then((m) => ({ default: m.LegalView })));
const RendezVousView = lazy(() => import('./components/ContentViews').then((m) => ({ default: m.RendezVousView })));
const NotFoundView = lazy(() => import('./components/ContentViews').then((m) => ({ default: m.NotFoundView })));

export default function App({ initialPath }: { initialPath?: string } = {}) {
  const [route, setRoute] = useState<Route>(() =>
    parsePath(initialPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/'))
  );
  const currentView = route.view;
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [preselectedBookingService, setPreselectedBookingService] = useState<string | undefined>(undefined);

  useEffect(() => {
    applySeo(seoFor(route));
  }, [route]);
  useApparition(currentView);

  const goTo = (next: Route, hash?: string) => {
    const path = routePath(next);
    if (window.location.pathname !== path || hash) {
      window.history.pushState(null, '', path + (hash ? `#${hash}` : ''));
    }
    setRoute(next);
  };

  useEffect(() => {
    const onPop = () => setRoute(parsePath(window.location.pathname));
    window.addEventListener('popstate', onPop);

    // Tous les liens internes (<a href="/...">, y compris dans les articles) naviguent sans recharger la page.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest('a');
      if (!a || a.target || a.hasAttribute('download')) return;
      const href = a.getAttribute('href');
      if (!href || !href.startsWith('/') || href.startsWith('//') || href.startsWith('/api/')) return;
      const [pathPart, hash] = href.split('#');
      e.preventDefault();
      const next = parsePath(pathPart);
      goTo(next, hash);
      if (hash) {
        setTimeout(() => document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' }), 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    };
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('popstate', onPop);
      document.removeEventListener('click', onClick);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleNavigate = (view: string, sectionId?: string) => {
    goTo({ view: view as View });
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (view === 'home' && sectionId) {
      setTimeout(() => document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' }), 50);
    }
  };

  const handleOpenBooking = (service?: string) => {
    // Réservation en ligne Fleety en service : tous les boutons de rendez-vous mènent à /rendez-vous.
    if (SITE.reservationUrl) return handleNavigate('rendezvous');
    setPreselectedBookingService(service);
    setBookingModalOpen(true);
  };

  const handleScrollToAtelier = () => {
    if (currentView !== 'home') {
      goTo({ view: 'home' });
      setTimeout(() => document.getElementById('atelier')?.scrollIntoView({ behavior: 'smooth' }), 50);
    } else {
      document.getElementById('atelier')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const home = () => handleNavigate('home');

  return (
    <div className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F] flex flex-col font-sans selection:bg-[#FF5A00] selection:text-white">
      <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[200] focus:bg-white focus:px-4 focus:py-2 focus:rounded-lg">
        Aller au contenu
      </a>
      <Header currentView={currentView === 'landing' ? `landing:${route.slug}` : currentView} onNavigate={handleNavigate} onOpenBooking={() => handleOpenBooking()} />

      <main id="contenu" className="relative isolate flex-1 pb-16 md:pb-0">
        {currentView !== 'home' && (
          // Ambiance discrète en haut des pages intérieures (halos + relief), derrière le contenu.
          <div className="absolute inset-x-0 top-0 h-[560px] -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
            <Halos intensite={0.14} />
            <Relief force={0.8} />
            <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-b from-transparent to-[#F5F5F7]" />
          </div>
        )}
        {currentView === 'home' && (
          <>
            <Hero onOpenBooking={() => handleOpenBooking()} onScrollToAtelier={handleScrollToAtelier} />
            <ServicesSection onSelectServiceForBooking={(srv) => handleOpenBooking(srv)} />
            <ProcessSection onOpenBooking={() => handleOpenBooking()} />
            <AboutSection onOpenBooking={() => handleOpenBooking()} />
            <BrandsSection />
            <LocationSection onOpenBooking={() => handleOpenBooking()} />
          </>
        )}

        <Suspense fallback={<div className="min-h-screen bg-[#F5F5F7]" />}>
          {currentView === 'services' && (
            <>
              <ServicesDetailView onSelectServiceForBooking={(srv) => handleOpenBooking(srv)} onNavigateHome={home} />
              <ServiceLinks />
            </>
          )}
          {currentView === 'service' && route.slug && (
            <ServicePageView key={route.slug} slug={route.slug} onBook={handleOpenBooking} />
          )}
          {currentView === 'landing' && route.slug && <LandingView key={route.slug} slug={route.slug} onBook={handleOpenBooking} />}
          {currentView === 'zone' && <ZoneView onBook={handleOpenBooking} />}
          {currentView === 'faq' && <FaqView onBook={handleOpenBooking} />}
          {currentView === 'glossaire' && <GlossaryView />}
          {currentView === 'rendezvous' && <RendezVousView />}
          {currentView === 'notfound' && <NotFoundView />}

          {currentView === 'legal' && route.slug && <LegalView key={route.slug} slug={route.slug} />}

          {currentView === 'contact' && <ContactView onNavigateHome={home} />}

          {currentView === 'blog' && (
            <BlogView
              key={route.slug || 'list'}
              initialArticleSlug={route.slug}
              onArticleChange={(slug) => goTo(slug ? { view: 'blog', slug } : { view: 'blog' })}
              onOpenBooking={(srv) => handleOpenBooking(srv)}
              onNavigateHome={home}
            />
          )}
        </Suspense>
      </main>

      <Footer onNavigate={handleNavigate} onOpenBooking={() => handleOpenBooking()} />

      <WhatsAppButton phoneNumber={SITE.whatsapp} displayPhone={SITE.phoneDisplay} />
      <MobileActionBar onOpenBooking={() => handleOpenBooking()} />
      <CookieBanner />

      {bookingModalOpen && (
        <Suspense fallback={null}>
          <BookingModal
            isOpen={bookingModalOpen}
            onClose={() => setBookingModalOpen(false)}
            preselectedService={preselectedBookingService}
          />
        </Suspense>
      )}
    </div>
  );
}

export { viewPath };
