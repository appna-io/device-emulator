import { cloneElement, isValidElement, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useContainedNavigation } from '../useContainedNavigation.js';
import { useHostStyles } from '../useHostStyles.js';

const WEBSITE_SANDBOX = 'allow-forms allow-modals allow-popups allow-same-origin allow-scripts';

const BLANK_PAGE = `<!doctype html>
<html>
  <head>
    <meta charset="utf-8">
    <style>
      html { overflow: auto !important; }
      body { margin: 0; overflow: visible !important; }
      html, body { overscroll-behavior: auto !important; }
      * { scrollbar-width: none; }
      ::-webkit-scrollbar { display: none; }
    </style>
  </head>
  <body></body>
</html>`;

function toSafeAreaCss(safeArea) {
  const variables = Object.entries(safeArea).map(
    ([side, inset]) => `--safe-area-inset-${side}: ${inset}px;`,
  );
  return `:root { ${variables.join(' ')} }`;
}

function toWebsiteAddress(url) {
  if (!URL.canParse(url, document.baseURI)) return undefined;
  const { protocol, href } = new URL(url, document.baseURI);
  return ['http:', 'https:'].includes(protocol) ? href : undefined;
}

function WebsitePage({ url, title, size }) {
  return (
    <iframe
      className="de-page"
      title={title}
      src={toWebsiteAddress(url)}
      sandbox={WEBSITE_SANDBOX}
      style={size}
    />
  );
}

function ReactPage({ title, size, safeArea, onPageChange, children }) {
  const [page, setPage] = useState(null);

  useHostStyles(page);
  useContainedNavigation(page);

  useEffect(() => {
    onPageChange(page);
    return () => onPageChange(null);
  }, [page, onPageChange]);

  return (
    <>
      <iframe
        className="de-page"
        title={title}
        srcDoc={BLANK_PAGE}
        style={size}
        onLoad={({ currentTarget }) => setPage(currentTarget.contentDocument)}
      />
      {page && createPortal(<style>{toSafeAreaCss(safeArea)}</style>, page.head)}
      {page && createPortal(children, page.body)}
    </>
  );
}

export default function DevicePage({ url, children, ...page }) {
  if (url) return <WebsitePage key={url} url={url} {...page} />;
  if (isValidElement(children) && children.type === 'iframe') {
    return cloneElement(children, { style: { ...page.size, ...children.props.style } });
  }
  return <ReactPage {...page}>{children}</ReactPage>;
}
