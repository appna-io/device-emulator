import { useLayoutEffect } from 'react';
import { listen } from './listen.js';

const STYLE_SOURCES = 'style, link[rel="stylesheet"]';
const SAFE_AREA_ENV = 'env(safe-area-inset-';
const SAFE_AREA_VAR = 'var(--safe-area-inset-';

function copyAttributes(source, target) {
  Array.from(target.attributes).forEach(({ name }) => {
    if (!source.hasAttribute(name)) target.removeAttribute(name);
  });
  Array.from(source.attributes).forEach(({ name, value }) => {
    if (target.getAttribute(name) !== value) target.setAttribute(name, value);
  });
}

function copyRootAttributes(page) {
  const { className } = document.body;
  copyAttributes(document.documentElement, page.documentElement);
  if (page.body.className !== className) page.body.className = className;
}

function readRules(sheet) {
  try {
    return Array.from(sheet.cssRules);
  } catch {
    return [];
  }
}

function readCss(source) {
  if (source.localName === 'link') return '';
  const injectedRules = () => readRules(source.sheet).map((rule) => rule.cssText);
  return source.textContent || injectedRules().join('\n');
}

function copyStyles(page, copies) {
  const sources = new Set(document.querySelectorAll(STYLE_SOURCES));
  copies.forEach((copy, source) => {
    if (sources.has(source)) return;
    copy.remove();
    copies.delete(source);
  });

  let previous = page.head.querySelector('style');
  sources.forEach((source) => {
    const copy = copies.get(source) ?? page.createElement(source.localName);
    const css = readCss(source);
    copyAttributes(source, copy);
    if (copy.textContent !== css) copy.textContent = css;
    if (!copies.has(source)) previous.after(copy);
    copies.set(source, copy);
    previous = copy;
  });
}

function simulateSafeArea(rules) {
  rules.forEach((rule) => {
    if (rule.cssRules) simulateSafeArea(Array.from(rule.cssRules));
    if (rule.style?.cssText.includes(SAFE_AREA_ENV)) {
      rule.style.cssText = rule.style.cssText.replaceAll(SAFE_AREA_ENV, SAFE_AREA_VAR);
    }
  });
}

export function useHostStyles(page) {
  useLayoutEffect(() => {
    if (!page) return undefined;
    const copies = new Map();
    const simulated = new WeakSet();

    const sync = () => {
      copyRootAttributes(page);
      copyStyles(page, copies);
      Array.from(page.styleSheets).forEach((sheet) => {
        if (simulated.has(sheet)) return;
        simulated.add(sheet);
        simulateSafeArea(readRules(sheet));
      });
    };

    const nodes = { childList: true, subtree: true };
    const observer = new MutationObserver(sync);
    observer.observe(document, {
      ...nodes,
      characterData: true,
      attributeFilter: ['href', 'media', 'disabled'],
    });
    observer.observe(document.documentElement, { attributes: true });
    observer.observe(document.body, { attributeFilter: ['class'] });
    observer.observe(page, { ...nodes, attributeFilter: ['class'] });
    const stopListening = listen(page, ['load'], sync, true);
    sync();
    return () => {
      observer.disconnect();
      stopListening();
    };
  }, [page]);
}
