/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, lazy, Suspense } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { BrandsSection } from './components/BrandsSection';
import { AboutSection } from './components/AboutSection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { SITE } from './config/site';
import { parsePath, viewPath, Route, View } from './lib/routes';
import { seoFor, applySeo } from './lib/seo';

const BookingModal = lazy(() => import('./components/BookingModal').then((m) => ({ default: m.BookingModal })));
const BikesView = lazy(() => import('./components/BikesView').then((m) => ({ default: m.BikesView })));
const ServicesDetailView = lazy(() => import('./components/ServicesDetailView').then((m) => ({ default: m.ServicesDetailView })));
const ContactView = lazy(() => import('./components/ContactView').then((m) => ({ default: m.ContactView })));
const UsedBikeCheckView = lazy(() => import('./components/UsedBikeCheckView').then((m) => ({ default: m.UsedBikeCheckView })));
const BlogView = lazy(() => import('./components/BlogView').then((m) => ({ default: m.BlogView })));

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

  useEffect(() => {
    const onPop = () => setRoute(parsePath(window.location.pathname));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const goTo = (next: Route) => {
    const path = viewPath(next.view, next.blogSlug);
    if (window.location.pathname !== path) {
      window.history.pushState(null, '', path);
    }
    setRoute(next);
  };

  const handleNavigate = (view: string, sectionId?: string) => {
    goTo({ view: view as View });
    window.scrollTo({ top: 0, behavior: 'instant' });

    if (view === 'home' && sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 50);
    }
  };

  const handleOpenBooking = (service?: string) => {
    setPreselectedBookingService(service);
    setBookingModalOpen(true);
  };

  const handleScrollToAtelier = () => {
    if (currentView !== 'home') {
      goTo({ view: 'home' });
      setTimeout(() => {
        const el = document.getElementById('atelier');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 50);
    } else {
      const el = document.getElementById('atelier');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#141413] flex flex-col font-sans selection:bg-[#FF5A00] selection:text-white">
      <Header
        currentView={currentView}
        onNavigate={handleNavigate}
        onOpenBooking={() => handleOpenBooking()}
      />

      <main className="flex-1">
        {currentView === 'home' && (
          <>
            <Hero
              onOpenBooking={() => handleOpenBooking()}
              onScrollToAtelier={handleScrollToAtelier}
            />

            <ServicesSection
              onSelectServiceForBooking={(srv) => handleOpenBooking(srv)}
            />

            <AboutSection
              onOpenBooking={() => handleOpenBooking()}
              onNavigateMotos={() => handleNavigate('motos')}
            />

            <BrandsSection />

            <LocationSection
              onOpenBooking={() => handleOpenBooking()}
            />
          </>
        )}

        <Suspense fallback={<div className="min-h-screen bg-[#FAFAF8]" />}>
          {currentView === 'services' && (
            <ServicesDetailView
              onSelectServiceForBooking={(srv) => handleOpenBooking(srv)}
              onNavigateHome={() => handleNavigate('home')}
            />
          )}

          {currentView === 'motos' &&
            (SITE.showBikeListings ? (
              <BikesView
                isAdmin={false}
                onAdminLogout={() => undefined}
                onOpenBookingForBike={(bike) => handleOpenBooking(`Visite moto : ${bike}`)}
                onNavigateHome={() => handleNavigate('home')}
              />
            ) : (
              <UsedBikeCheckView
                onOpenBooking={(srv) => handleOpenBooking(srv)}
                onNavigateHome={() => handleNavigate('home')}
              />
            ))}

          {currentView === 'contact' && (
            <ContactView
              onNavigateHome={() => handleNavigate('home')}
            />
          )}

          {currentView === 'blog' && (
            <BlogView
              key={route.blogSlug || 'list'}
              initialArticleSlug={route.blogSlug}
              onArticleChange={(slug) => goTo({ view: 'blog', blogSlug: slug || undefined })}
              onOpenBooking={(srv) => handleOpenBooking(srv)}
              onNavigateHome={() => handleNavigate('home')}
            />
          )}
        </Suspense>
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenBooking={() => handleOpenBooking()}
      />

      <WhatsAppButton phoneNumber={SITE.whatsapp} displayPhone={SITE.phoneDisplay} />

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
