import { useEffect } from 'react';
import { listen } from './listen.js';

function followLink(link) {
  const page = link.ownerDocument;
  const href = link.getAttribute('href');
  if (!href.startsWith('#')) {
    window.open(link.href, '_blank', 'noopener');
    return;
  }
  const target = page.getElementById(href.slice(1)) ?? page.documentElement;
  page.defaultView.scrollBy(0, target.getBoundingClientRect().top);
}

function containNavigation(event) {
  const link = event.target.closest('a[href]');
  if (event.defaultPrevented || (event.type === 'click' && !link)) return;
  event.preventDefault();
  if (link) followLink(link);
}

export function useContainedNavigation(page) {
  useEffect(() => {
    if (!page) return undefined;
    return listen(page, ['click', 'submit'], containNavigation);
  }, [page]);
}
