import { useState, useMemo } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Search, Share2, Check } from 'lucide-react';
import { ALL_ARTICLES as BLOG_ARTICLES } from '../data/articles';
import { Markdown } from './Markdown';

interface BlogViewProps {
  onOpenBooking: (serviceName?: string) => void;
  onNavigateHome: () => void;
  initialArticleSlug?: string;
  onArticleChange?: (slug: string | null) => void;
}

export function BlogView({ onOpenBooking, onNavigateHome, initialArticleSlug, onArticleChange }: BlogViewProps) {
  const [selectedArticleSlug, setSelectedArticleSlug] = useState<string | null>(
    initialArticleSlug || null
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('TOUS');
  const [copiedLink, setCopiedLink] = useState(false);

  const categories = ['TOUS', 'Enduro', 'Pneumatiques', 'Trail & Voyage', 'Motocross', 'Mécanique & Atelier'];

  const filteredArticles = useMemo(() => {
    return BLOG_ARTICLES.filter((art) => {
      const matchesCat = selectedCategory === 'TOUS' || art.category === selectedCategory;
      const q = searchQuery.toLowerCase();
      const matchesQuery =
        art.title.toLowerCase().includes(q) ||
        art.summary.toLowerCase().includes(q) ||
        art.keywords.some((k) => k.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const currentArticle = useMemo(() => {
    if (!selectedArticleSlug) return null;
    return BLOG_ARTICLES.find((a) => a.slug === selectedArticleSlug) || null;
  }, [selectedArticleSlug]);

  const handleSelectArticle = (slug: string) => {
    setSelectedArticleSlug(slug);
    onArticleChange?.(slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToList = () => {
    setSelectedArticleSlug(null);
    onArticleChange?.(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="pt-28 pb-24 min-h-screen text-[#1D1D1F]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-4 mb-10">
          <button
            onClick={onNavigateHome}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#636366] hover:text-[#1D1D1F] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Retour à l’accueil</span>
          </button>

          {currentArticle && (
            <>
              <span className="text-[#D2D2D7]">/</span>
              <button
                onClick={handleBackToList}
                className="text-sm font-medium text-[#636366] hover:text-[#1D1D1F] transition-colors cursor-pointer"
              >
                Tous les guides
              </button>
            </>
          )}
        </div>

        {currentArticle ? (
          <article className="max-w-3xl mx-auto">
            <header className="mb-10 pb-8 border-b border-[#E0E0E5]">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#636366] mb-4">
                <span className="font-medium text-[#C2410C]">{currentArticle.category}</span>
                <span>·</span>
                <span>{currentArticle.publishedDate}</span>
                <span>·</span>
                <span>{currentArticle.readTime}</span>
              </div>

              <h1
                className="font-heading font-bold text-[#1D1D1F] tracking-[-0.035em] leading-[1.05] mb-6"
                style={{ fontSize: 'clamp(1.875rem, 4vw, 3rem)', textWrap: 'balance' }}
              >
                {currentArticle.title}
              </h1>

              <p className="text-base sm:text-lg text-[#636366] leading-relaxed mb-6">
                {currentArticle.summary}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[#636366]">
                <span>Par {currentArticle.author}</span>
                <button
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1D1D1F] hover:text-[#FF5A00] transition-colors cursor-pointer"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
                  <span>{copiedLink ? 'Lien copié' : 'Partager'}</span>
                </button>
              </div>
            </header>

            <Markdown source={currentArticle.content} />

            <div className="mt-14 bg-white border border-[#E0E0E5] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <h3 className="font-heading font-bold text-lg text-[#1D1D1F]">
                  Besoin d’une intervention sur votre machine ?
                </h3>
                <p className="text-sm text-[#636366] mt-1">
                  Petite Rue des Prés 1, 7000 Mons · sur rendez-vous
                </p>
              </div>
              <button
                onClick={() => onOpenBooking(currentArticle.category)}
                className="px-5 py-2.5 bg-[#FF5A00] hover:bg-[#E04E00] text-[#1D1D1F] text-sm font-medium rounded-lg transition-colors cursor-pointer shrink-0"
              >
                Prendre rendez-vous
              </button>
            </div>

            <div className="mt-14 pt-8 border-t border-[#E0E0E5]">
              <h3 className="font-heading font-bold text-lg text-[#1D1D1F] mb-6">
                À lire également
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[...BLOG_ARTICLES].filter((a) => a.id !== currentArticle.id).sort((a, b) => Number(b.category === currentArticle.category) - Number(a.category === currentArticle.category))
                  .slice(0, 2)
                  .map((other) => (
                    <a
                      key={other.id}
                      href={`/blog/${other.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleSelectArticle(other.slug);
                      }}
                      className="bg-white border border-[#E0E0E5] hover:border-[#C7C7CC] rounded-2xl p-6 text-left transition-colors flex flex-col justify-between group cursor-pointer"
                    >
                      <div>
                        <span className="text-xs text-[#C2410C] font-medium block mb-2">
                          {other.category} · {other.readTime}
                        </span>
                        <h4 className="font-heading font-bold text-base text-[#1D1D1F] group-hover:text-[#FF5A00] transition-colors leading-snug">
                          {other.title}
                        </h4>
                      </div>
                      <div className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#636366]">
                        <span>Lire le guide</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </a>
                  ))}
              </div>
            </div>
          </article>
        ) : (
          <div>
            <div className="max-w-2xl mb-12">
              <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#C2410C] mb-4">
                Guides techniques
              </p>
              <h1
                className="fondu font-heading font-bold text-[#1D1D1F] tracking-[-0.04em] leading-[1.02] mb-6"
                style={{ fontSize: 'clamp(2.4rem, 5.4vw, 4.25rem)', textWrap: 'balance' }}
              >
                Le carnet d’atelier.
              </h1>
              <p className="text-base text-[#636366] leading-relaxed">
                Conseils d’entretien, montage bib mousse et préparation tout-terrain rédigés par nos mécaniciens à Mons.
              </p>
            </div>

            {/* Clean Filters & Search */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 mb-8 border-b border-[#E0E0E5]">
              <div className="inline-flex flex-wrap gap-1.5 p-1 bg-[#E8E8ED] rounded-xl">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      selectedCategory === cat
                        ? 'bg-white text-[#1D1D1F] shadow-xs'
                        : 'text-[#636366] hover:text-[#1D1D1F]'
                    }`}
                  >
                    {cat === 'TOUS' ? 'Tous' : cat}
                  </button>
                ))}
              </div>

              <div className="relative min-w-[260px]">
                <Search className="w-4 h-4 text-[#636366] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Rechercher un guide..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white border border-[#E0E0E5] focus:border-[#FF5A00] rounded-xl pl-10 pr-4 py-2 text-sm text-[#1D1D1F] focus:outline-none"
                />
              </div>
            </div>

            <div className="divide-y divide-[#E0E0E5]">
              {filteredArticles.length === 0 ? (
                <div className="text-center py-16">
                  <BookOpen className="w-8 h-8 text-[#636366] mx-auto mb-3" />
                  <p className="text-sm text-[#636366] mb-4">
                    Aucun guide ne correspond à votre recherche.
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('TOUS');
                    }}
                    className="px-4 py-2 bg-[#E8E8ED] text-[#1D1D1F] text-xs font-medium rounded-lg cursor-pointer"
                  >
                    Réinitialiser les filtres
                  </button>
                </div>
              ) : (
                filteredArticles.map((art) => (
                  <article key={art.id} className="py-8 first:pt-2 group">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#636366] mb-2">
                      <span className="font-medium text-[#C2410C]">{art.category}</span>
                      <span>·</span>
                      <span>{art.publishedDate}</span>
                      <span>·</span>
                      <span>{art.readTime}</span>
                    </div>

                    <h2 className="font-heading font-bold text-xl sm:text-2xl text-[#1D1D1F] group-hover:text-[#FF5A00] transition-colors cursor-pointer mb-2.5">
                      <a
                        href={`/blog/${art.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleSelectArticle(art.slug);
                        }}
                      >
                        {art.title}
                      </a>
                    </h2>

                    <p className="text-sm text-[#636366] leading-relaxed max-w-3xl mb-4">
                      {art.summary}
                    </p>

                    <div className="flex items-center gap-6 text-xs font-medium">
                      <button
                        onClick={() => handleSelectArticle(art.slug)}
                        className="inline-flex items-center gap-1.5 text-[#1D1D1F] hover:text-[#FF5A00] transition-colors cursor-pointer"
                      >
                        <span>Lire l’article</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => onOpenBooking(art.category)}
                        className="text-[#636366] hover:text-[#1D1D1F] transition-colors cursor-pointer"
                      >
                        Prendre rendez-vous
                      </button>
                    </div>
                  </article>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
