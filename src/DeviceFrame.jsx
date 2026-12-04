import { DEVICES, findDevice } from './devices.js';
import { useDevice } from './useDevice.js';
import DeviceWorkspace from './components/DeviceWorkspace.jsx';
import './styles.css';

export default function DeviceFrame({
  device = DEVICES[0],
  orientation = 'portrait',
  zoom = null,
  showFrame = true,
  showStatusBar = true,
  statusBarColor,
  url,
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

  return (
    <div className={`de-root de-frame ${className}`} style={style}>
      <DeviceWorkspace view={view} url={url} statusBarColor={statusBarColor}>
        {children}
      </DeviceWorkspace>
    </div>
  );
}
