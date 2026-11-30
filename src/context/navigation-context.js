import { createContext } from 'react';

export const NavigationContext = createContext(null);

export const PAGE_PATHS = {
  home: '/',
  about: '/about',
  treatments: '/treatments',
  faq: '/faq',
  contact: '/contact',
  'privacy-policy': '/privacy-policy',
  terms: '/terms'
};

export function getPageHref(pageId) {
  return PAGE_PATHS[pageId] || '/';
}
