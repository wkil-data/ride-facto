import { ReactNode } from 'react';
import { ArrowRight, ChevronDown, Phone } from 'lucide-react';
import { SITE } from '../config/site';
import { FaqItem } from '../data/contentTypes';
import { Halos, Relief } from './Ambiance';

export function Crumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Fil d’Ariane" className="mb-8 text-sm text-[#636366]">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-2">
            {i > 0 && <span className="text-[#D2D2D7]" aria-hidden="true">/</span>}
            {it.href ? (
              <a href={it.href} className="hover:text-[#1D1D1F] transition-colors">{it.label}</a>
            ) : (
              <span aria-current="page" className="text-[#1D1D1F]">{it.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHead({ kicker, title, intro, children }: { kicker: string; title: string; intro?: string; children?: ReactNode }) {
  return (
    <header className="max-w-3xl mb-12">
      <p className="fondu text-[13px] font-semibold uppercase tracking-[0.18em] text-[#C2410C] mb-4">{kicker}</p>
      <h1
        className="fondu font-heading font-bold text-[#1D1D1F] tracking-[-0.04em] leading-[1.02] mb-6"
        style={{ fontSize: 'clamp(2.4rem, 5.4vw, 4.25rem)', textWrap: 'balance', animationDelay: '0.08s' }}
      >
        {title}
      </h1>
      {intro && <p className="fondu text-lg sm:text-xl text-[#636366] leading-relaxed" style={{ animationDelay: '0.18s' }}>{intro}</p>}
      {children}
    </header>
  );
}

export function Faq({ items, title = 'Questions fréquentes' }: { items: FaqItem[]; title?: string }) {
  if (!items.length) return null;
  return (
    <section className="mt-16">
      <h2 className="font-heading font-bold text-2xl text-[#1D1D1F] mb-6">{title}</h2>
      <div className="divide-y divide-[#E0E0E5] border-y border-[#E0E0E5]">
        {items.map((f, i) => (
          <details key={i} className="group py-4">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-medium text-[#1D1D1F]">
              <span>{f.q}</span>
              <ChevronDown className="w-5 h-5 shrink-0 text-[#C2410C] transition-transform group-open:rotate-180" />
            </summary>
            <p className="mt-3 text-sm text-[#636366] leading-relaxed">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function CtaBand({ title, text, label, onBook }: { title: string; text: string; label: string; onBook: () => void }) {
  return (
    <section className="sur-sombre relative overflow-hidden mt-16 bg-black text-white rounded-2xl p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <Halos intensite={0.35} />
        <Relief ton="#FFFFFF" />
      </div>
      <div className="relative max-w-xl">
        <h2 className="font-heading font-bold text-3xl tracking-[-0.03em] mb-2">{title}</h2>
        <p className="text-sm text-white/70 leading-relaxed">{text}</p>
      </div>
      <div className="relative flex flex-col sm:flex-row gap-3 shrink-0">
        <button
          onClick={onBook}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#FF5A00] hover:bg-white text-[#1D1D1F] text-sm font-semibold rounded-lg transition-colors cursor-pointer"
        >
          {label}
          <ArrowRight className="w-4 h-4" />
        </button>
        <a
          href={`tel:${SITE.phoneE164}`}
          className="btn-verre inline-flex items-center justify-center gap-2 px-6 py-3 hover:border-white text-sm font-semibold rounded-lg transition-colors"
        >
          <Phone className="w-4 h-4" />
          {SITE.phoneDisplay}
        </a>
      </div>
    </section>
  );
}

export function LinkCard({ href, kicker, title, text }: { href: string; kicker?: string; title: string; text?: string }) {
  return (
    <a href={href} className="carte-vivante group block bg-white border border-[#E0E0E5] hover:border-[#D2D2D7] rounded-2xl p-6">
      {kicker && <span className="block text-xs font-medium text-[#C2410C] mb-2">{kicker}</span>}
      <span className="block font-heading font-bold text-lg text-[#1D1D1F] group-hover:text-[#C2410C] transition-colors leading-snug tracking-[-0.02em]">{title}</span>
      {text && <span className="block mt-2 text-sm text-[#636366] leading-relaxed">{text}</span>}
      <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1D1D1F]">
        En savoir plus <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
      </span>
    </a>
  );
}
