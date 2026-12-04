import { useEffect, useRef, useState } from 'react';
import { NO_DEVICE, NO_INSETS } from './devices.js';
import { getFitScale, getGeometry, getPageInset } from './geometry.js';
import { useKeyboard } from './useKeyboard.js';

function useContentSize(ref) {
  const [size, setSize] = useState(null);

  useEffect(() => {
    const observer = new ResizeObserver(([{ contentRect }]) => {
      if (contentRect.width && contentRect.height) setSize(contentRect);
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);

  return size;
}

function useIsNew(value) {
  const lastValue = useRef(value);

  useEffect(() => {
    lastValue.current = value;
  }, [value]);

  return lastValue.current !== value;
}

export function useDevice({ device, orientation, zoom, showFrame, showStatusBar }) {
  const workspaceRef = useRef(null);
  const workspace = useContentSize(workspaceRef);
  const isResized = useIsNew(workspace);
  const [page, setPage] = useState(null);
  const keyboard = useKeyboard(page);

  const isBare = device === null;
  const isMeasured = workspace !== null;
  const shownDevice = device ?? NO_DEVICE;
  const look = {
    orientation: isBare ? 'portrait' : orientation,
    showFrame: showFrame && !isBare,
    showStatusBar,
  };
  const geometry = getGeometry(shownDevice, look);
  const scale = isBare ? 1 : (zoom ?? getFitScale(workspace, geometry.body));

  return {
    ...look,
    device: shownDevice,
    isBare,
    isFitted: zoom === null,
    isMeasured,
    isResized,
    geometry,
    scale,
    inset: isBare || !isMeasured ? NO_INSETS : getPageInset(workspace, geometry, scale),
    keyboard,
    page,
    setPage,
    workspaceRef,
  };
}
