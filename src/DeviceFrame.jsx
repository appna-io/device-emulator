import { useEffect, useRef } from 'react';
import { DEVICES, findDevice } from './devices.js';
import { useDevice } from './useDevice.js';
import DeviceWorkspace from './components/DeviceWorkspace.jsx';
import './styles.css';

function useLayoutCallback({ isMeasured, scale, inset }, onLayout) {
  const { top, right, bottom, left } = inset;
  const latestCallback = useRef(onLayout);

  useEffect(() => {
    latestCallback.current = onLayout;
  }, [onLayout]);

  useEffect(() => {
    if (isMeasured) latestCallback.current?.({ scale, inset: { top, right, bottom, left } });
  }, [isMeasured, scale, top, right, bottom, left]);
}

export default function DeviceFrame({
  device = DEVICES[0],
  orientation = 'portrait',
  zoom = null,
  showFrame = true,
  showStatusBar = true,
  statusBarColor,
  url,
  onLayout,
  className = '',
  style,
  children,
}) {
  const view = useDevice({
    device: findDevice(device),
    orientation,
    zoom,
    showFrame,
    showStatusBar,
  });

  useLayoutCallback(view, onLayout);

  return (
    <div className={`de-root de-frame ${className}`} style={style}>
      <DeviceWorkspace view={view} url={url} statusBarColor={statusBarColor}>
        {children}
      </DeviceWorkspace>
    </div>
  );
}
