import { prerender } from 'react-dom/static';
import App from './App';
import { ALL_ARTICLES, findArticle, parseFrDate } from './data/articles';
import { SITE } from './config/site';
import { parsePath, allPaths, REDIRECTS } from './lib/routes';
import { seoFor } from './lib/seo';

export const ROUTES = allPaths(ALL_ARTICLES.map((a) => a.slug));

export async function render(path: string): Promise<string> {
  const { prelude } = await prerender(<App initialPath={path} />);
  const reader = prelude.getReader();
  const decoder = new TextDecoder();
  let html = '';
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    html += decoder.decode(value, { stream: true });
  }
  return html + decoder.decode();
}

export function seo(path: string) {
  return seoFor(parsePath(path));
}

export function articleFor(path: string) {
  const route = parsePath(path);
  const art = route.view === 'blog' && route.slug ? findArticle(route.slug) : undefined;
  if (!art) return null;
  const d = parseFrDate(art.publishedDate);
  return { ...art, isoDate: d ? d.toISOString().slice(0, 10) : undefined };
}

export { SITE, REDIRECTS };
