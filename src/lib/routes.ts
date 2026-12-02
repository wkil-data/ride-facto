import { BLOG_ARTICLES } from '../data/blogArticles';

export type View = 'home' | 'services' | 'motos' | 'contact' | 'blog';

export interface Route {
  view: View;
  blogSlug?: string;
}

const VIEW_PATHS: Record<View, string> = {
  home: '/',
  services: '/services',
  motos: '/motos',
  blog: '/blog',
  contact: '/contact',
};

export function viewPath(view: string, blogSlug?: string): string {
  if (view === 'blog' && blogSlug) return `/blog/${blogSlug}`;
  return VIEW_PATHS[view as View] ?? '/';
}

export function parsePath(pathname: string): Route {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean.startsWith('/blog/')) {
    const slug = clean.slice('/blog/'.length);
    if (BLOG_ARTICLES.some((a) => a.slug === slug)) return { view: 'blog', blogSlug: slug };
    return { view: 'blog' };
  }
  const match = (Object.entries(VIEW_PATHS) as [View, string][]).find(([, p]) => p === clean);
  return { view: match ? match[0] : 'home' };
}
