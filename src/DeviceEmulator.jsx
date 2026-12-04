import { useState } from 'react';
import { DEVICES, createCustomDevice } from './devices.js';
import { useDevice } from './useDevice.js';
import DeviceWorkspace from './components/DeviceWorkspace.jsx';
import EmulatorToolbar from './components/EmulatorToolbar.jsx';
import StartPage from './components/StartPage.jsx';
import './styles.css';

const DEFAULT_SETTINGS = {
  orientation: 'portrait',
  zoom: null,
  showFrame: true,
  showStatusBar: true,
};

export default function DeviceEmulator({
  url,
  devices = DEVICES,
  className = '',
  style,
  children = <StartPage />,
}) {
  const [settings, setSettings] = useState({ ...DEFAULT_SETTINGS, deviceId: devices[0].id });
  const [reloadCount, setReloadCount] = useState(0);

  const options = [...devices, createCustomDevice(settings.customSize)];
  const device = options.find(({ id }) => id === settings.deviceId) ?? options[0];
  const view = useDevice({ ...settings, device });

  return (
    <div className={`de-root de-emulator ${className}`} style={style}>
      <div className="de-layout">
        <EmulatorToolbar
          devices={options}
          view={view}
          settings={settings}
          onChange={(changes) => setSettings((current) => ({ ...current, ...changes }))}
          onReload={() => setReloadCount((count) => count + 1)}
        />
        <DeviceWorkspace view={view} url={url} contentKey={reloadCount}>
          {children}
        </DeviceWorkspace>
      </div>
    </div>
  );
}
