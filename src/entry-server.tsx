import { prerender } from 'react-dom/static';
import App from './App';
import { BLOG_ARTICLES } from './data/blogArticles';
import { SITE } from './config/site';
import { parsePath } from './lib/routes';
import { seoFor } from './lib/seo';

export const ROUTES = ['/', '/services', '/motos', '/blog', '/contact', ...BLOG_ARTICLES.map((a) => `/blog/${a.slug}`)];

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
  return route.blogSlug ? BLOG_ARTICLES.find((a) => a.slug === route.blogSlug) ?? null : null;
}

export { SITE };
