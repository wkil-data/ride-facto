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
import { SITE } from './config/site';
import { parsePath, viewPath, routePath, Route, View } from './lib/routes';
import { seoFor, applySeo } from './lib/seo';

const BookingModal = lazy(() => import('./components/BookingModal').then((m) => ({ default: m.BookingModal })));
const BikesView = lazy(() => import('./components/BikesView').then((m) => ({ default: m.BikesView })));
const ServicesDetailView = lazy(() => import('./components/ServicesDetailView').then((m) => ({ default: m.ServicesDetailView })));
const ContactView = lazy(() => import('./components/ContactView').then((m) => ({ default: m.ContactView })));
const UsedBikeCheckView = lazy(() => import('./components/UsedBikeCheckView').then((m) => ({ default: m.UsedBikeCheckView })));
const BlogView = lazy(() => import('./components/BlogView').then((m) => ({ default: m.BlogView })));
const ServicePageView = lazy(() => import('./components/ContentViews').then((m) => ({ default: m.ServicePageView })));
const ServiceLinks = lazy(() => import('./components/ContentViews').then((m) => ({ default: m.ServiceLinks })));
const LandingView = lazy(() => import('./components/ContentViews').then((m) => ({ default: m.LandingView })));
const ZoneView = lazy(() => import('./components/ContentViews').then((m) => ({ default: m.ZoneView })));
const FaqView = lazy(() => import('./components/ContentViews').then((m) => ({ default: m.FaqView })));
const GlossaryView = lazy(() => import('./components/ContentViews').then((m) => ({ default: m.GlossaryView })));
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
    <div className="min-h-screen bg-[#FAFAF8] text-[#141413] flex flex-col font-sans selection:bg-[#FF5A00] selection:text-white">
      <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[200] focus:bg-white focus:px-4 focus:py-2 focus:rounded-lg">
        Aller au contenu
      </a>
      <Header currentView={currentView} onNavigate={handleNavigate} onOpenBooking={() => handleOpenBooking()} />

      <main id="contenu" className="flex-1 pb-16 md:pb-0">
        {currentView === 'home' && (
          <>
            <Hero onOpenBooking={() => handleOpenBooking()} onScrollToAtelier={handleScrollToAtelier} />
            <ServicesSection onSelectServiceForBooking={(srv) => handleOpenBooking(srv)} />
            <ProcessSection onOpenBooking={() => handleOpenBooking()} />
            <AboutSection onOpenBooking={() => handleOpenBooking()} onNavigateMotos={() => handleNavigate('motos')} />
            <BrandsSection />
            <LocationSection onOpenBooking={() => handleOpenBooking()} />
          </>
        )}

        <Suspense fallback={<div className="min-h-screen bg-[#FAFAF8]" />}>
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
          {currentView === 'notfound' && <NotFoundView />}

          {currentView === 'motos' &&
            (SITE.showBikeListings ? (
              <BikesView
                isAdmin={false}
                onAdminLogout={() => undefined}
                onOpenBookingForBike={(bike) => handleOpenBooking(`Visite moto : ${bike}`)}
                onNavigateHome={home}
              />
            ) : (
              <UsedBikeCheckView onOpenBooking={(srv) => handleOpenBooking(srv)} onNavigateHome={home} />
            ))}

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
