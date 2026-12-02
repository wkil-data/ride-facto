import { useState } from 'react';
import { Logo } from './Logo';
import { X } from 'lucide-react';
import { SITE } from '../config/site';
import { SERVICE_PAGES } from '../data/servicePages';
import { LANDING_PAGES } from '../data/landingPages';
import { openCookieSettings } from './CookieBanner';

interface FooterProps {
  onNavigate: (view: string, sectionId?: string) => void;
  onOpenBooking: () => void;
}

export function Footer({ onNavigate, onOpenBooking }: FooterProps) {
  const [legalModal, setLegalModal] = useState<string | null>(null);
  return (
    <footer className="bg-[#F2F1ED] border-t border-[#E6E4DE] pt-16 pb-12 text-[#6E6D6A] select-none">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#E6E4DE]">
          {/* Col 1: Brand & Address */}
          <div className="md:col-span-4 space-y-4">
            <Logo size="md" showSubtitle />
            <p className="text-sm text-[#6E6D6A] max-w-sm leading-relaxed">
              Atelier moto indépendant dédié à l’entretien, la réparation, les pneumatiques et la préparation tout-terrain à Mons.
            </p>
            <div className="text-xs text-[#6E6D6A] space-y-1.5 pt-1">
              <div>Petite Rue des Prés 1, 7000 Mons</div>
              <div className="tabular-nums">{SITE.hoursDisplay} · {SITE.phoneDisplay}</div>
              <div>
                <a
                  href="mailto:info@ride-factory.be"
                  className="text-[#141413] hover:text-[#FF5A00] transition-colors font-medium"
                >
                  info@ride-factory.be
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Services */}
          <div className="md:col-span-3">
            <h3 className="font-heading font-semibold text-sm text-[#141413] mb-4">Services</h3>
            <ul className="space-y-1 text-sm">
              {SERVICE_PAGES.map((sp) => (
                <li key={sp.slug}>
                  <a href={`/services/${sp.slug}`} className="inline-block py-1.5 hover:text-[#141413] transition-colors">{sp.navTitle}</a>
                </li>
              ))}
              {LANDING_PAGES.map((lp) => (
                <li key={lp.slug}>
                  <a href={`/${lp.slug}`} className="inline-block py-1.5 hover:text-[#141413] transition-colors">{lp.kicker}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Navigation */}
          <div className="md:col-span-2">
            <h3 className="font-heading font-semibold text-sm text-[#141413] mb-4">
              Navigation
            </h3>
            <ul className="space-y-1 text-sm">
              <li>
                <a
                  href="/#atelier"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home', 'atelier');
                  }}
                  className="py-1.5 hover:text-[#141413] transition-colors cursor-pointer"
                >
                  L’atelier
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('services');
                  }}
                  className="py-1.5 hover:text-[#141413] transition-colors cursor-pointer"
                >
                  Services & Tarifs
                </a>
              </li>
              <li>
                <a
                  href="/motos"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('motos');
                  }}
                  className="py-1.5 hover:text-[#141413] transition-colors cursor-pointer"
                >
                  Contrôle avant achat
                </a>
              </li>
              <li>
                <a
                  href="/blog"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('blog');
                  }}
                  className="py-1.5 hover:text-[#141413] transition-colors cursor-pointer"
                >
                  Guides techniques
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  className="py-1.5 hover:text-[#141413] transition-colors cursor-pointer"
                >
                  Contact
                </a>
              </li>
              <li>
                <a href="/zone-intervention" className="py-1.5 inline-block hover:text-[#141413] transition-colors">Zone d’intervention</a>
              </li>
              <li>
                <a href="/faq" className="py-1.5 inline-block hover:text-[#141413] transition-colors">Questions fréquentes</a>
              </li>
              <li>
                <a href="/glossaire" className="py-1.5 inline-block hover:text-[#141413] transition-colors">Glossaire</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Action & Socials */}
          <div className="md:col-span-3 flex flex-col justify-between space-y-6">
            <div>
              <h3 className="font-heading font-semibold text-sm text-[#141413] mb-4">
                Réseaux & Rendez-vous
              </h3>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm mb-5">
                {SITE.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block py-1.5 hover:text-[#141413] transition-colors"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
              <button
                onClick={onOpenBooking}
                className="px-5 py-3 bg-[#141413] hover:bg-[#FF5A00] text-white text-sm font-medium rounded-lg transition-colors cursor-pointer"
              >
                Prendre rendez-vous
              </button>
            </div>
          </div>
        </div>

        {/* Quiet Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6E6D6A]">
          <div className="flex items-center gap-3">
            <span>© {new Date().getFullYear()} Ride Factory Mons</span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-[#141413]">Work. Ride. Repeat.</span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => setLegalModal('mentions')}
              className="hover:text-[#141413] transition-colors cursor-pointer"
            >
              Mentions légales
            </button>
            <button
              onClick={() => setLegalModal('cgv')}
              className="hover:text-[#141413] transition-colors cursor-pointer"
            >
              Conditions générales
            </button>
            <button
              onClick={() => setLegalModal('privacy')}
              className="hover:text-[#141413] transition-colors cursor-pointer"
            >
              Confidentialité
            </button>
            {(SITE.analytics.ga4Id || SITE.analytics.metaPixelId) && (
              <button onClick={openCookieSettings} className="hover:text-[#141413] transition-colors cursor-pointer">
                Gérer les cookies
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Legal Modal */}
      {legalModal && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="bg-white border border-[#E6E4DE] rounded-2xl max-w-lg w-full p-6 sm:p-8 relative max-h-[80vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setLegalModal(null)}
              className="absolute top-5 right-5 p-1.5 text-[#6E6D6A] hover:text-[#141413] rounded-lg hover:bg-[#F2F1ED] cursor-pointer"
              aria-label="Fermer"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="font-heading font-bold text-xl text-[#141413] mb-4">
              {legalModal === 'mentions'
                ? 'Mentions légales'
                : legalModal === 'cgv'
                ? 'Conditions générales'
                : 'Politique de confidentialité'}
            </h3>

            <div className="space-y-4 text-sm text-[#6E6D6A] leading-relaxed">
              {legalModal === 'mentions' && (
                <>
                  <p>
                    <strong className="text-[#141413]">Éditeur du site :</strong> Ride Factory, Petite Rue des Prés 1, 7000 Mons, Belgique.
                  </p>
                  <p>
                    <strong className="text-[#141413]">Contact :</strong>{' '}
                    <a href="mailto:info@ride-factory.be" className="text-[#FF5A00] hover:underline">
                      info@ride-factory.be
                    </a>{' '}
                    · 0470/55.66.96
                  </p>
                  <p>
                    <strong className="text-[#141413]">Activité :</strong> Atelier de réparation, entretien et préparation de motocycles, vente de pièces et véhicules.
                  </p>
                </>
              )}

              {legalModal === 'cgv' && (
                <>
                  <p>
                    Toute intervention mécanique fait l’objet d’un ordre de réparation préalable ou d’un devis validé par le client.
                  </p>
                  <p>
                    Les pièces d’usure remplacées sont tenues à disposition du propriétaire lors de la restitution du véhicule.
                  </p>
                </>
              )}

              {legalModal === 'privacy' && (
                <>
                  <p>
                    Les données recueillies dans le cadre des demandes de rendez-vous sont exclusivement destinées au suivi technique de votre dossier par Ride Factory.
                  </p>
                  <p>
                    Conformément au RGPD, vous disposez d’un droit d’accès, de rectification et d’effacement en nous contactant à l’adresse{' '}
                    <a href="mailto:info@ride-factory.be" className="text-[#FF5A00] hover:underline">
                      info@ride-factory.be
                    </a>.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}

    </footer>
  );
}
