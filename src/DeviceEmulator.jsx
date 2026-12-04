import { useEffect, useRef, useState } from 'react';
import { DEVICES, createCustomDevice } from './devices.js';
import { getFitScale, getGeometry } from './geometry.js';
import { useKeyboard } from './useKeyboard.js';
import DeviceFrame from './components/DeviceFrame.jsx';
import DeviceKeyboard from './components/DeviceKeyboard.jsx';
import DeviceScreen from './components/DeviceScreen.jsx';
import EmulatorToolbar from './components/EmulatorToolbar.jsx';
import StartPage from './components/StartPage.jsx';
import './styles.css';

const DEFAULT_SETTINGS = {
  orientation: 'portrait',
  zoom: null,
  showFrame: true,
  showStatusBar: true,
};

function useContentSize(ref) {
  const [size, setSize] = useState(null);

  useEffect(() => {
    const observer = new ResizeObserver(([{ contentRect }]) => setSize(contentRect));
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);

  return size;
}

export default function DeviceEmulator({
  children = <StartPage />,
  devices = DEVICES,
  className = '',
  style,
}) {
  const workspaceRef = useRef(null);
  const workspace = useContentSize(workspaceRef);
  const [settings, setSettings] = useState({ ...DEFAULT_SETTINGS, deviceId: devices[0].id });
  const [reloadCount, setReloadCount] = useState(0);
  const [page, setPage] = useState(null);
  const keyboard = useKeyboard(page);

  const options = [...devices, createCustomDevice(settings.customSize)];
  const device = options.find(({ id }) => id === settings.deviceId) ?? options[0];
  const geometry = getGeometry(device, settings);
  const scale = settings.zoom ?? getFitScale(workspace, geometry.body);

  const reloadPreview = () => {
    setPage(null);
    setReloadCount((count) => count + 1);
  };

  return (
    <div className={`de-root ${className}`} style={style}>
      <div className="de-layout">
        <EmulatorToolbar
          devices={options}
          device={device}
          geometry={geometry}
          settings={settings}
          scale={scale}
          keyboard={keyboard}
          onChange={(changes) => setSettings((current) => ({ ...current, ...changes }))}
          onReload={reloadPreview}
        />
        <div ref={workspaceRef} className="de-workspace" data-fit={settings.zoom === null}>
          {workspace && (
            <DeviceFrame device={device} geometry={geometry} settings={settings} scale={scale}>
              <DeviceScreen
                key={reloadCount}
                device={device}
                geometry={geometry}
                keyboard={keyboard}
                page={page}
                onLoad={setPage}
              >
                {children}
              </DeviceScreen>
              <DeviceKeyboard
                key={device.platform}
                platform={device.platform}
                height={geometry.keyboardHeight}
                safeArea={geometry.safeArea}
                keyboard={keyboard}
              />
            </DeviceFrame>
          )}
        </div>
      </div>
    </div>
  );
}
