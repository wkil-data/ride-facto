import { Logo } from './Logo';
import { SITE } from '../config/site';
import { SERVICE_PAGES } from '../data/servicePages';
import { LANDING_PAGES } from '../data/landingPages';
import { openCookieSettings } from './CookieBanner';

interface FooterProps {
  onNavigate: (view: string, sectionId?: string) => void;
  onOpenBooking: () => void;
}

export function Footer({ onOpenBooking }: FooterProps) {
  return (
    <footer className="bg-[#E8E8ED] border-t border-[#E0E0E5] pt-16 pb-12 text-[#636366] select-none">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#E0E0E5]">
          {/* Col 1: Brand & Address */}
          <div className="md:col-span-4 space-y-4">
            <Logo size="md" showSubtitle />
            <p className="text-sm text-[#636366] max-w-sm leading-relaxed">
              Atelier moto indépendant dédié à l’entretien, la réparation, les pneumatiques et la préparation tout-terrain à Mons.
            </p>
            <div className="text-xs text-[#636366] space-y-1.5 pt-1">
              <div>Petite Rue des Prés 1, 7000 Mons</div>
              <div className="tabular-nums">{SITE.hoursDisplay} · {SITE.phoneDisplay}</div>
              <div>
                <a
                  href="mailto:info@ride-factory.be"
                  className="text-[#1D1D1F] hover:text-[#FF5A00] transition-colors font-medium"
                >
                  info@ride-factory.be
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Services */}
          <div className="md:col-span-3">
            <h2 className="font-heading font-semibold text-sm text-[#1D1D1F] mb-4">Services</h2>
            <ul className="space-y-1 text-sm">
              {SERVICE_PAGES.map((sp) => (
                <li key={sp.slug}>
                  <a href={`/services/${sp.slug}`} className="inline-block py-1.5 hover:text-[#1D1D1F] transition-colors">{sp.navTitle}</a>
                </li>
              ))}
              {/* Pages par marque exclues : liées depuis la section marques de l'accueil */}
              {LANDING_PAGES.filter((lp) => !lp.slug.startsWith('garage-')).map((lp) => (
                <li key={lp.slug}>
                  <a href={`/${lp.slug}`} className="inline-block py-1.5 hover:text-[#1D1D1F] transition-colors">{lp.kicker}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Navigation */}
          <div className="md:col-span-2">
            <h2 className="font-heading font-semibold text-sm text-[#1D1D1F] mb-4">
              Navigation
            </h2>
            <ul className="space-y-1 text-sm">
              {[
                { href: '/#atelier', label: 'L’atelier' },
                { href: '/services', label: 'Services' },
                { href: '/blog', label: 'Conseils d’atelier' },
                { href: '/zone-intervention', label: 'Zone d’intervention' },
                { href: '/faq', label: 'Questions fréquentes' },
                { href: '/glossaire', label: 'Glossaire' },
                { href: '/contact', label: 'Contact' },
              ].map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="py-1.5 inline-block hover:text-[#1D1D1F] transition-colors">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Action & Socials */}
          <div className="md:col-span-3 flex flex-col justify-between space-y-6">
            <div>
              <h2 className="font-heading font-semibold text-sm text-[#1D1D1F] mb-4">
                Réseaux & Rendez-vous
              </h2>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm mb-5">
                {SITE.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block py-1.5 hover:text-[#1D1D1F] transition-colors"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
              <button
                onClick={onOpenBooking}
                className="px-5 py-3 bg-[#1D1D1F] hover:bg-[#C2410C] text-white text-sm font-medium rounded-lg transition-colors cursor-pointer"
              >
                Prendre rendez-vous
              </button>
            </div>
          </div>
        </div>

        {/* Quiet Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#636366]">
          <div className="flex items-center gap-3">
            <span>© {new Date().getFullYear()} Ride Factory · WILDERNESS SRL · BE0803.247.694</span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-[#1D1D1F]">La mécanique n’est pas une approximation.</span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a href="/mentions-legales" className="hover:text-[#1D1D1F] transition-colors">Mentions légales</a>
            <a href="/conditions-generales" className="hover:text-[#1D1D1F] transition-colors">Conditions générales</a>
            <a href="/confidentialite" className="hover:text-[#1D1D1F] transition-colors">Confidentialité</a>
            {(SITE.analytics.ga4Id || SITE.analytics.metaPixelId) && (
              <button onClick={openCookieSettings} className="hover:text-[#1D1D1F] transition-colors cursor-pointer">
                Gérer les cookies
              </button>
            )}
          </div>
        </div>
      </div>

    </footer>
  );
}
