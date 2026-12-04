import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { revealCaret } from '../typing.js';
import { useContainedNavigation } from '../useContainedNavigation.js';
import { useHostStyles } from '../useHostStyles.js';
import { useSurfaceColor } from '../useSurfaceColor.js';
import DeviceStatusBar from './DeviceStatusBar.jsx';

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

function useCaretReveal(viewportRef, field) {
  useEffect(() => {
    if (!field) return undefined;
    const observer = new ResizeObserver(() => revealCaret(field));
    observer.observe(viewportRef.current);
    return () => observer.disconnect();
  }, [viewportRef, field]);
}

export default function DeviceScreen({ device, geometry, keyboard, page, onLoad, children }) {
  const viewportRef = useRef(null);
  const surface = useSurfaceColor(page);
  const { viewport, statusBarHeight, safeArea, keyboardHeight } = geometry;
  const keyboardInset = keyboard.isOpen ? keyboardHeight : 0;

  useHostStyles(page);
  useContainedNavigation(page);
  useCaretReveal(viewportRef, keyboard.field);

  return (
    <>
      {statusBarHeight > 0 && (
        <DeviceStatusBar
          platform={device.platform}
          height={statusBarHeight}
          padding={device.statusBar.padding}
          surface={surface}
        />
      )}
      <div
        ref={viewportRef}
        className="de-viewport"
        style={{ '--de-height': `${viewport.height}px`, '--de-inset': `${keyboardInset}px` }}
      >
        <iframe
          className="de-page"
          title={`${device.name} preview`}
          srcDoc={BLANK_PAGE}
          style={viewport}
          onLoad={({ currentTarget }) => onLoad(currentTarget.contentDocument)}
        />
      </div>
      {page && createPortal(<style>{toSafeAreaCss(safeArea)}</style>, page.head)}
      {page && createPortal(children, page.body)}
    </>
  );
}
