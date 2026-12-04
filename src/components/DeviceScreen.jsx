import { useEffect, useRef } from 'react';
import { revealCaret } from '../typing.js';
import { useSurfaceColor } from '../useSurfaceColor.js';
import DevicePage from './DevicePage.jsx';
import DeviceStatusBar from './DeviceStatusBar.jsx';

function useCaretReveal(viewportRef, field) {
  useEffect(() => {
    if (!field) return undefined;
    const observer = new ResizeObserver(() => revealCaret(field));
    observer.observe(viewportRef.current);
    return () => observer.disconnect();
  }, [viewportRef, field]);
}

export default function DeviceScreen({ view, url, statusBarColor, children }) {
  const { device, geometry, keyboard, page, setPage } = view;
  const { viewport, statusBarHeight, safeArea, keyboardHeight } = geometry;
  const viewportRef = useRef(null);
  const pageColor = useSurfaceColor(page);

  useCaretReveal(viewportRef, keyboard.field);

  return (
    <>
      {statusBarHeight > 0 && (
        <DeviceStatusBar
          platform={device.platform}
          height={statusBarHeight}
          padding={device.statusBar.padding}
          surface={statusBarColor ?? pageColor}
        />
      )}
      <div
        ref={viewportRef}
        className="de-viewport"
        style={{
          '--de-height': `${viewport.height}px`,
          '--de-inset': `${keyboard.isOpen ? keyboardHeight : 0}px`,
        }}
      >
        <DevicePage
          url={url}
          title={device.name}
          size={viewport}
          safeArea={safeArea}
          onPageChange={setPage}
        >
          {children}
        </DevicePage>
      </div>
    </>
  );
}
