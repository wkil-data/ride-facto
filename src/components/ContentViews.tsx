import { Check } from 'lucide-react';
import { SERVICE_PAGES } from '../data/servicePages';
import { LANDING_PAGES } from '../data/landingPages';
import { ZONE_AREAS, ZONE_FAQ, ZONE_INTRO } from '../data/zone';
import { FAQ_GROUPS } from '../data/faq';
import { GLOSSARY } from '../data/glossary';
import { LEGAL_PAGES } from '../data/legalPages';
import { findArticle } from '../data/articles';
import { Markdown } from './Markdown';
import { isLiveLink } from '../lib/links';
import { SITE } from '../config/site';
import { Crumbs, CtaBand, Faq, LinkCard, PageHead } from './pageParts';

type Book = (label?: string) => void;

const Shell = ({ children }: { children: React.ReactNode }) => (
  <div className="pt-28 pb-24 min-h-screen text-[#1D1D1F]">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">{children}</div>
  </div>
);

function Related({ slugs }: { slugs: string[] }) {
  const arts = slugs.map((s) => findArticle(s)).filter((a): a is NonNullable<typeof a> => Boolean(a));
  if (!arts.length) return null;
  return (
    <section className="mt-16">
      <h2 className="font-heading font-bold text-2xl mb-6">À lire aussi</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {arts.map((a) => (
          <LinkCard key={a.slug} href={`/blog/${a.slug}`} kicker={a.category} title={a.title} />
        ))}
      </div>
    </section>
  );
}

/* ---------------- /services/<slug> ---------------- */
export function ServicePageView({ slug, onBook }: { slug: string; onBook: Book }) {
  const s = SERVICE_PAGES.find((x) => x.slug === slug)!;
  const others = SERVICE_PAGES.filter((x) => x.slug !== slug);
  return (
    <Shell>
      <Crumbs items={[{ label: 'Accueil', href: '/' }, { label: 'Services', href: '/services' }, { label: s.navTitle }]} />
      <PageHead kicker={s.kicker} title={s.h1} intro={s.intro}>
        <button
          onClick={() => onBook(s.bookingLabel)}
          className="mt-8 inline-flex px-6 py-3 bg-[#FF5A00] hover:bg-[#E04E00] text-[#1D1D1F] text-sm font-medium rounded-lg transition-colors cursor-pointer"
        >
          Prendre rendez-vous
        </button>
      </PageHead>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8">
          <section className="mb-12">
            <h2 className="font-heading font-bold text-2xl mb-6">Ce que nous faisons</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {s.included.map((it) => (
                <div key={it.title} className="bg-white border border-[#E0E0E5] rounded-xl p-5">
                  <h3 className="font-heading font-semibold text-base mb-1.5">{it.title}</h3>
                  <p className="text-sm text-[#636366] leading-relaxed">{it.text}</p>
                </div>
              ))}
            </div>
          </section>
          <Markdown source={s.body} />
          <section className="mt-12">
            <h2 className="font-heading font-bold text-2xl mb-6">Comment ça se passe</h2>
            <ol className="space-y-5">
              {s.process.map((p, i) => (
                <li key={p.title} className="flex gap-4">
                  <span className="font-mono text-sm text-[#C2410C] pt-0.5">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="font-heading font-semibold">{p.title}</h3>
                    <p className="text-sm text-[#636366] leading-relaxed mt-1">{p.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>
        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-[#E0E0E5] rounded-2xl p-6">
            <h2 className="font-heading font-bold text-lg mb-4">Pour qui</h2>
            <ul className="space-y-2.5">
              {s.forWho.map((w) => (
                <li key={w} className="flex gap-2.5 text-sm"><Check className="w-4 h-4 mt-0.5 text-[#C2410C] shrink-0" />{w}</li>
              ))}
            </ul>
          </div>
          <div className="bg-white border border-[#E0E0E5] rounded-2xl p-6">
            <h2 className="font-heading font-bold text-lg mb-4">Quand venir</h2>
            <ul className="space-y-2.5">
              {s.signs.map((w) => (
                <li key={w} className="flex gap-2.5 text-sm"><Check className="w-4 h-4 mt-0.5 text-[#C2410C] shrink-0" />{w}</li>
              ))}
            </ul>
          </div>
          <nav aria-label="Autres services" className="bg-[#E8E8ED] rounded-2xl p-6">
            <h2 className="font-heading font-bold text-lg mb-3">Autres services</h2>
            <ul className="space-y-2 text-sm">
              {others.map((o) => (
                <li key={o.slug}><a href={`/services/${o.slug}`} className="hover:text-[#FF5A00]">{o.navTitle}</a></li>
              ))}
            </ul>
          </nav>
        </aside>
      </div>

      <Faq items={s.faq} />
      <Related slugs={s.relatedArticles} />
      <CtaBand title="Vous roulez. Nous nous occupons du reste." text="Décrivez votre moto et votre besoin : nous revenons vers vous pour fixer un créneau." label="Demander un rendez-vous" onBook={() => onBook(s.bookingLabel)} />
    </Shell>
  );
}

/* ---------------- /<landing> ---------------- */
/** Page de réservation Fleety intégrée. Hauteur fixe : la page Fleety défile dans le cadre (D-072 côté Fleety). */
const Reservation = () => (
  <iframe
    src={SITE.reservationUrl}
    title="Réservation d’un rendez-vous à l’atelier Ride Factory"
    className="block w-full h-[900px] rounded-2xl bg-white border border-[#E0E0E5]"
  />
);

export function LandingView({ slug, onBook }: { slug: string; onBook: Book }) {
  const l = LANDING_PAGES.find((x) => x.slug === slug)!;
  const svc = SERVICE_PAGES.find((s) => s.slug === l.relatedService);
  const enLigne = Boolean(l.reservation && SITE.reservationUrl);
  // Réservation dans la page : les boutons descendent au calendrier au lieu de quitter la page.
  const book = enLigne
    ? () => document.getElementById('reserver')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    : () => onBook(l.bookingLabel);
  return (
    <Shell>
      <Crumbs items={[{ label: 'Accueil', href: '/' }, { label: l.kicker }]} />
      <PageHead kicker={l.kicker} title={l.h1} intro={l.intro}>
        <button
          onClick={book}
          className="mt-8 inline-flex px-6 py-3 bg-[#FF5A00] hover:bg-[#E04E00] text-[#1D1D1F] text-sm font-medium rounded-lg transition-colors cursor-pointer"
        >
          {l.cta}
        </button>
      </PageHead>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-14">
        {l.bullets.map((b) => (
          <li key={b} className="flex gap-3 bg-white border border-[#E0E0E5] rounded-xl p-5 text-sm">
            <Check className="w-4 h-4 mt-0.5 text-[#C2410C] shrink-0" />
            {b}
          </li>
        ))}
      </ul>
      {l.checks && (
        <section className="mb-14">
          <h2 className="font-heading font-bold text-2xl mb-6">Les points contrôlés</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {l.checks.map((group) => (
              <div key={group.title} className="bg-white border border-[#E0E0E5] rounded-2xl p-6">
                <h3 className="font-heading font-bold text-lg mb-4">{group.title}</h3>
                <ul className="space-y-2.5">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#1D1D1F]/85">
                      <Check className="w-4 h-4 mt-0.5 text-[#C2410C] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}
      {enLigne && (
        <section id="reserver" className="mb-14 scroll-mt-24">
          <h2 className="font-heading font-bold text-2xl mb-2">Choisissez votre créneau</h2>
          <p className="text-[#636366] mb-6">Sélectionnez la prestation, puis le jour et l’heure. L’atelier vous confirme le rendez-vous par e-mail.</p>
          <Reservation />
        </section>
      )}
      <div className="max-w-3xl space-y-10">
        {l.sections.map((sec) => (
          <section key={sec.title}>
            <h2 className="font-heading font-bold text-2xl mb-3">{sec.title}</h2>
            <Markdown source={sec.text} />
          </section>
        ))}
      </div>
      <Faq items={l.faq} />
      {svc && (
        <section className="mt-16 max-w-md">
          <LinkCard href={`/services/${svc.slug}`} kicker="Service associé" title={svc.navTitle} text={svc.intro} />
        </section>
      )}
      <CtaBand
        title={l.h1}
        text={enLigne ? 'Choisissez votre créneau en ligne : l’atelier vous confirme le rendez-vous par e-mail.' : 'Un message suffit pour réserver un créneau à l’atelier.'}
        label={l.cta}
        onBook={book}
      />
    </Shell>
  );
}

/* ---------------- /services (index enrichi) ---------------- */
export function ServiceLinks() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
      <h2 className="font-heading font-bold text-2xl text-[#1D1D1F] mb-6">Chaque service en détail</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {SERVICE_PAGES.map((s) => (
          <LinkCard key={s.slug} href={`/services/${s.slug}`} kicker={s.kicker} title={s.navTitle} text={s.intro} />
        ))}
      </div>
    </section>
  );
}

/* ---------------- /zone-intervention ---------------- */
export function ZoneView({ onBook }: { onBook: Book }) {
  return (
    <Shell>
      <Crumbs items={[{ label: 'Accueil', href: '/' }, { label: 'Zone d’intervention' }]} />
      <PageHead kicker="Mons · Hainaut · Wallonie" title="Un atelier à Mons pour les motards du Hainaut." />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7"><Markdown source={ZONE_INTRO} /></div>
        <div className="lg:col-span-5">
          <ul className="divide-y divide-[#E0E0E5] border-y border-[#E0E0E5]">
            {ZONE_AREAS.map((z) => (
              <li key={z.name} className="py-4">
                <h2 className="font-heading font-semibold text-base">{z.name}</h2>
                <p className="text-sm text-[#636366] mt-1 leading-relaxed">{z.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <Faq items={ZONE_FAQ} />
      <CtaBand title="Prévoir votre passage" text="Convenez d’un créneau : nous préparons les pièces avant votre arrivée." label="Prendre rendez-vous" onBook={() => onBook()} />
    </Shell>
  );
}

/* ---------------- /rendez-vous ---------------- */
export function RendezVousView() {
  return (
    <Shell>
      <Crumbs items={[{ label: 'Accueil', href: '/' }, { label: 'Prendre rendez-vous' }]} />
      <PageHead
        kicker="Rendez-vous"
        title="Choisissez votre créneau à l’atelier."
        intro="Choisissez la prestation, puis le jour et l’heure qui vous conviennent. Vous recevez un e-mail dès votre réservation, avec un lien pour l’annuler si besoin."
      />
      <Reservation />
      <p className="mt-8 max-w-3xl text-[#636366] leading-relaxed">
        Une panne, un devis de préparation ou des photos à nous montrer ?{' '}
        <a href="/contact" className="text-[#C2410C] font-semibold underline underline-offset-4">Écrivez-nous</a> ou appelez le{' '}
        <a href={`tel:${SITE.phoneE164}`} className="text-[#C2410C] font-semibold underline underline-offset-4 whitespace-nowrap">{SITE.phoneDisplay}</a>.
      </p>
    </Shell>
  );
}

/* ---------------- /faq ---------------- */
export function FaqView({ onBook }: { onBook: Book }) {
  return (
    <Shell>
      <Crumbs items={[{ label: 'Accueil', href: '/' }, { label: 'Questions fréquentes' }]} />
      <PageHead kicker="FAQ" title="Questions fréquentes." intro="Les réponses aux questions que l’on nous pose le plus souvent à l’atelier." />
      <div className="max-w-3xl">
        {FAQ_GROUPS.map((g) => (
          <Faq key={g.title} title={g.title} items={g.items} />
        ))}
      </div>
      <CtaBand title="Une autre question ?" text="Écrivez-nous avec la marque, le modèle et l’année de votre moto." label="Nous contacter" onBook={() => onBook()} />
    </Shell>
  );
}

/* ---------------- /glossaire ---------------- */
export function GlossaryView() {
  const sorted = [...GLOSSARY].sort((a, b) => a.term.localeCompare(b.term, 'fr'));
  const letters = Array.from(new Set(sorted.map((g) => g.term[0].toUpperCase())));
  return (
    <Shell>
      <Crumbs items={[{ label: 'Accueil', href: '/' }, { label: 'Glossaire' }]} />
      <PageHead kicker="Glossaire" title="La mécanique moto, mot à mot." intro="Les termes de l’atelier tout-terrain expliqués simplement." />
      <nav aria-label="Lettres" className="flex flex-wrap gap-2 mb-10">
        {letters.map((l) => (
          <a key={l} href={`#lettre-${l}`} className="w-9 h-9 inline-flex items-center justify-center rounded-lg bg-[#E8E8ED] text-sm font-medium hover:bg-[#C2410C] hover:text-white">{l}</a>
        ))}
      </nav>
      <dl className="max-w-3xl divide-y divide-[#E0E0E5]">
        {sorted.map((g, i) => {
          const first = i === 0 || sorted[i - 1].term[0].toUpperCase() !== g.term[0].toUpperCase();
          return (
            <div key={g.term} id={first ? `lettre-${g.term[0].toUpperCase()}` : undefined} className="py-5 scroll-mt-28">
              <dt className="font-heading font-bold text-lg">{g.term}</dt>
              <dd className="mt-1.5 text-sm text-[#636366] leading-relaxed">
                {g.definition}{' '}
                {g.related && isLiveLink(g.related) && <a href={g.related} className="text-[#1D1D1F] underline decoration-[#FF5A00] underline-offset-4">En savoir plus</a>}
              </dd>
            </div>
          );
        })}
      </dl>
    </Shell>
  );
}

/* ---------------- pages légales ---------------- */
export function LegalView({ slug }: { slug: string }) {
  const p = LEGAL_PAGES.find((x) => x.slug === slug)!;
  const [y, m, d] = p.updated.split('-');
  return (
    <Shell>
      <Crumbs items={[{ label: 'Accueil', href: '/' }, { label: p.title }]} />
      <PageHead kicker="Informations légales" title={p.title} intro={`Mise à jour le ${d}/${m}/${y}.`} />
      <div className="max-w-3xl">
        <Markdown source={p.body} />
      </div>
    </Shell>
  );
}

/* ---------------- 404 ---------------- */
export function NotFoundView() {
  return (
    <Shell>
      <PageHead kicker="Erreur 404" title="Cette page n’existe pas." intro="Elle a peut-être été déplacée. Voici où aller :" />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-4xl">
        <LinkCard href="/services" title="Nos services" />
        <LinkCard href="/blog" title="Conseils d’atelier" />
        <LinkCard href="/contact" title="Prendre rendez-vous" />
      </div>
    </Shell>
  );
}
