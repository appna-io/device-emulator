import DeviceBody from './DeviceBody.jsx';
import DeviceKeyboard from './DeviceKeyboard.jsx';
import DeviceScreen from './DeviceScreen.jsx';

export default function DeviceWorkspace({ view, url, statusBarColor, contentKey, children }) {
  const {
    device,
    geometry,
    isBare,
    isFitted,
    isMeasured,
    isResized,
    keyboard,
    page,
    workspaceRef,
  } = view;

  return (
    <div
      ref={workspaceRef}
      className="de-workspace"
      data-fit={isFitted}
      data-bare={isBare}
      data-resized={isResized}
    >
      {isMeasured && (
        <DeviceBody view={view}>
          <DeviceScreen key={contentKey} view={view} url={url} statusBarColor={statusBarColor}>
            {children}
          </DeviceScreen>
          {page && !isBare && (
            <DeviceKeyboard
              key={device.platform}
              platform={device.platform}
              height={geometry.keyboardHeight}
              safeArea={geometry.safeArea}
              keyboard={keyboard}
            />
          )}
        </DeviceBody>
      )}
    </div>
  );
}
