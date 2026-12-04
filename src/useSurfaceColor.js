import { useEffect, useState } from 'react';
import { listen } from './listen.js';

const OPAQUE_COLOR = /^(?!rgba)[^/]+$/;

function readSurfaceColor(page) {
  const view = page.defaultView;
  let node = page.elementFromPoint(view.innerWidth / 2, 1);
  while (node) {
    const { backgroundColor } = view.getComputedStyle(node);
    if (OPAQUE_COLOR.test(backgroundColor)) return backgroundColor;
    node = node.parentElement;
  }
  return 'white';
}

export function useSurfaceColor(page) {
  const [color, setColor] = useState(null);

  useEffect(() => {
    if (!page) return undefined;
    const sample = () => setColor(readSurfaceColor(page));
    const mutations = new MutationObserver(sample);
    const resizes = new ResizeObserver(sample);
    mutations.observe(page, { attributes: true, childList: true, subtree: true });
    resizes.observe(page.documentElement);
    const stopListening = listen(page, ['load', 'scroll', 'transitionend'], sample, true);
    return () => {
      mutations.disconnect();
      resizes.disconnect();
      stopListening();
      setColor(null);
    };
  }, [page]);

  return color;
}
