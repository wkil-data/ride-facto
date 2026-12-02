import { BLOG_ARTICLES, BlogArticle } from './blogArticles';
import { NEW_BLOG_ARTICLES } from './blogArticlesNew';

const FR_MONTHS: Record<string, number> = {
  janvier: 0, février: 1, fevrier: 1, mars: 2, avril: 3, mai: 4, juin: 5,
  juillet: 6, août: 7, aout: 7, septembre: 8, octobre: 9, novembre: 10, décembre: 11, decembre: 11,
};

/** "15 Février 2026" -> Date (UTC). */
export function parseFrDate(fr: string): Date | null {
  const m = /^(\d{1,2})\s+(\S+)\s+(\d{4})$/.exec(fr.trim().toLowerCase());
  if (!m || FR_MONTHS[m[2]] === undefined) return null;
  return new Date(Date.UTC(Number(m[3]), FR_MONTHS[m[2]], Number(m[1])));
}

/**
 * Publication progressive : un article daté dans le futur n'apparaît qu'à partir de sa date
 * (le site est reconstruit chaque semaine par .github/workflows/deploy.yml).
 */
declare const __BUILD_TIME__: number;
// Date figée au build (client et pré-rendu voient la même liste -> pas d'écart à l'hydratation).
const NOW = new Date(typeof __BUILD_TIME__ === 'number' ? __BUILD_TIME__ : Date.now());

export const ALL_ARTICLES: BlogArticle[] = [...NEW_BLOG_ARTICLES, ...BLOG_ARTICLES]
  .filter((a) => {
    const d = parseFrDate(a.publishedDate);
    return !d || d.getTime() <= NOW.getTime();
  })
  .sort((a, b) => (parseFrDate(b.publishedDate)?.getTime() ?? 0) - (parseFrDate(a.publishedDate)?.getTime() ?? 0));

export function findArticle(slug: string): BlogArticle | undefined {
  return ALL_ARTICLES.find((a) => a.slug === slug);
}
