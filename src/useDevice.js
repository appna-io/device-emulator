import { useEffect, useRef, useState } from 'react';
import { createBareDevice } from './devices.js';
import { getFitScale, getGeometry } from './geometry.js';
import { useKeyboard } from './useKeyboard.js';

const UNMEASURED = { width: 0, height: 0 };

function useContentSize(ref) {
  const [size, setSize] = useState(null);

  useEffect(() => {
    const observer = new ResizeObserver(([{ contentRect }]) => setSize(contentRect));
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);

  return size;
}

export function useDevice({ device, orientation, zoom, showFrame, showStatusBar }) {
  const workspaceRef = useRef(null);
  const workspace = useContentSize(workspaceRef);
  const [page, setPage] = useState(null);
  const keyboard = useKeyboard(page);

  const isBare = device === null;
  const shownDevice = device ?? createBareDevice(workspace ?? UNMEASURED);
  const look = {
    orientation: isBare ? 'portrait' : orientation,
    showFrame: showFrame && !isBare,
    showStatusBar,
  };
  const geometry = getGeometry(shownDevice, look);

  return {
    ...look,
    device: shownDevice,
    isBare,
    isFitted: zoom === null,
    isMeasured: workspace !== null,
    geometry,
    scale: isBare ? 1 : (zoom ?? getFitScale(workspace, geometry.body)),
    keyboard,
    page,
    setPage,
    workspaceRef,
  };
}
