import { ReactNode } from 'react';
import { ArrowRight, ChevronDown, Phone } from 'lucide-react';
import { SITE } from '../config/site';
import { FaqItem } from '../data/contentTypes';

export function Crumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Fil d’Ariane" className="mb-8 text-sm text-[#6E6D6A]">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-2">
            {i > 0 && <span className="text-[#D4D1C9]" aria-hidden="true">/</span>}
            {it.href ? (
              <a href={it.href} className="hover:text-[#141413] transition-colors">{it.label}</a>
            ) : (
              <span aria-current="page" className="text-[#141413]">{it.label}</span>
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
      <p className="text-sm font-medium text-[#C2410C] mb-3">{kicker}</p>
      <h1
        className="font-heading font-extrabold text-[#141413] tracking-tight leading-[1.08] mb-5"
        style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.4rem)', textWrap: 'balance' }}
      >
        {title}
      </h1>
      {intro && <p className="text-base sm:text-lg text-[#6E6D6A] leading-relaxed">{intro}</p>}
      {children}
    </header>
  );
}

export function Faq({ items, title = 'Questions fréquentes' }: { items: FaqItem[]; title?: string }) {
  if (!items.length) return null;
  return (
    <section className="mt-16">
      <h2 className="font-heading font-bold text-2xl text-[#141413] mb-6">{title}</h2>
      <div className="divide-y divide-[#E6E4DE] border-y border-[#E6E4DE]">
        {items.map((f, i) => (
          <details key={i} className="group py-4">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-medium text-[#141413]">
              <span>{f.q}</span>
              <ChevronDown className="w-5 h-5 shrink-0 text-[#C2410C] transition-transform group-open:rotate-180" />
            </summary>
            <p className="mt-3 text-sm text-[#6E6D6A] leading-relaxed">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function CtaBand({ title, text, label, onBook }: { title: string; text: string; label: string; onBook: () => void }) {
  return (
    <section className="mt-16 bg-[#141413] text-white rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
      <div className="max-w-xl">
        <h2 className="font-heading font-bold text-2xl mb-2">{title}</h2>
        <p className="text-sm text-white/70 leading-relaxed">{text}</p>
      </div>
      <div className="flex flex-col sm:flex-row gap-3 shrink-0">
        <button
          onClick={onBook}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#FF5A00] hover:bg-[#E04E00] text-[#141413] text-sm font-medium rounded-lg transition-colors cursor-pointer"
        >
          {label}
          <ArrowRight className="w-4 h-4" />
        </button>
        <a
          href={`tel:${SITE.phoneE164}`}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-white/25 hover:border-white text-white text-sm font-medium rounded-lg transition-colors"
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
    <a href={href} className="group block bg-white border border-[#E6E4DE] hover:border-[#C9C6BE] rounded-2xl p-6 transition-colors">
      {kicker && <span className="block text-xs font-medium text-[#C2410C] mb-2">{kicker}</span>}
      <span className="block font-heading font-bold text-lg text-[#141413] group-hover:text-[#FF5A00] transition-colors leading-snug">{title}</span>
      {text && <span className="block mt-2 text-sm text-[#6E6D6A] leading-relaxed">{text}</span>}
      <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#141413]">
        En savoir plus <ArrowRight className="w-3.5 h-3.5" />
      </span>
    </a>
  );
}
