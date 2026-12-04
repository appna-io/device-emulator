import { CUSTOM_DEVICE } from '../devices.js';
import { orient } from '../geometry.js';
import CustomDimensions from './CustomDimensions.jsx';
import DeviceSelector from './DeviceSelector.jsx';

const ORIENTATIONS = { portrait: 'Portrait', landscape: 'Landscape' };
const ZOOM_LEVELS = [0.25, 0.33, 0.5, 0.67, 0.8, 0.9, 1, 1.25, 1.5, 2];

function ToolButton({ label, ...props }) {
  return <button type="button" className="de-button" aria-label={label} {...props} />;
}

function Switch({ label, isOn, ...props }) {
  return (
    <button type="button" role="switch" className="de-switch" aria-checked={isOn} {...props}>
      {label}
    </button>
  );
}

function OrientationToggle({ value, onChange }) {
  return (
    <div className="de-segments" role="group" aria-label="Orientation">
      {Object.entries(ORIENTATIONS).map(([orientation, label]) => (
        <button
          key={orientation}
          type="button"
          aria-pressed={orientation === value}
          onClick={() => onChange(orientation)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

function ZoomControls({ scale, isFitted, onChange }) {
  const zoomIn = ZOOM_LEVELS.find((level) => level > scale + 0.005);
  const zoomOut = ZOOM_LEVELS.findLast((level) => level < scale - 0.005);

  return (
    <div className="de-zoom" role="group" aria-label="Zoom">
      <span>Zoom</span>
      <ToolButton label="Zoom out" disabled={!zoomOut} onClick={() => onChange(zoomOut)}>
        −
      </ToolButton>
      <output>{Math.round(scale * 100)}%</output>
      <ToolButton label="Zoom in" disabled={!zoomIn} onClick={() => onChange(zoomIn)}>
        +
      </ToolButton>
      <ToolButton label="Reset zoom" disabled={isFitted} onClick={() => onChange(null)}>
        Reset
      </ToolButton>
    </div>
  );
}

export default function EmulatorToolbar({ devices, view, settings, onChange, onReload }) {
  const { device, geometry, isFitted, keyboard, page, scale } = view;
  const { orientation, showFrame, showStatusBar } = settings;
  const { screen, viewport, statusBarHeight } = geometry;
  const hasStatusBar = device.statusBar.height[orientation] > 0;

  const keepPreviewFocus = (event) => {
    const isEditingSize = document.activeElement.localName === 'input';
    if (!isEditingSize && event.target.localName !== 'input') event.preventDefault();
  };

  const applyCustomSize = (size) =>
    onChange({ deviceId: CUSTOM_DEVICE.id, customSize: orient(size, orientation) });

  return (
    <div
      className="de-toolbar"
      role="toolbar"
      aria-label="Emulator controls"
      onMouseDown={keepPreviewFocus}
    >
      <DeviceSelector
        devices={devices}
        selectedId={device.id}
        onSelect={(deviceId) => onChange({ deviceId })}
      />
      <div className="de-group">
        <CustomDimensions {...screen} onChange={applyCustomSize} />
        <span className="de-note">
          Viewport {viewport.width} × {viewport.height}
          {statusBarHeight > 0 && ` + ${statusBarHeight} px status bar`}
        </span>
      </div>
      <OrientationToggle
        value={orientation}
        onChange={(value) => onChange({ orientation: value })}
      />
      <ZoomControls
        scale={scale}
        isFitted={isFitted}
        onChange={(value) => onChange({ zoom: value })}
      />
      <div className="de-group de-switches">
        <Switch
          label="Device frame"
          isOn={showFrame}
          onClick={() => onChange({ showFrame: !showFrame })}
        />
        <Switch
          label="Status bar"
          isOn={showStatusBar && hasStatusBar}
          disabled={!hasStatusBar}
          title={hasStatusBar ? undefined : `${device.name} hides it in ${orientation}`}
          onClick={() => onChange({ showStatusBar: !showStatusBar })}
        />
        <Switch
          label="Keyboard"
          isOn={keyboard.isOpen}
          disabled={!page}
          title={page ? undefined : 'Types into React content only'}
          onClick={keyboard.isOpen ? keyboard.hide : keyboard.show}
        />
      </div>
      <ToolButton onClick={onReload}>Reload preview</ToolButton>
    </div>
  );
}
