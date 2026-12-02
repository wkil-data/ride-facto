import { findArticle } from '../data/articles';

/** Un lien interne vers un article programmé (pas encore publié) n'est pas rendu cliquable. */
export function isLiveLink(href: string): boolean {
  if (!href.startsWith('/blog/')) return true;
  return Boolean(findArticle(href.slice(6).replace(/[#?].*$/, '').replace(/\/+$/, '')));
}
