const KEYBOARD_MAX_SHARE = 0.55;

export const orient = ({ width, height }, orientation) =>
  orientation === 'landscape' ? { width: height, height: width } : { width, height };

export function getGeometry(device, { orientation, showFrame, showStatusBar }) {
  const { inline, block, band } = device.frame;
  const screen = orient(device.screen, orientation);
  const edge = showFrame
    ? orient({ width: inline + band, height: block + band }, orientation)
    : { width: 0, height: 0 };
  const statusBarHeight = showStatusBar ? device.statusBar.height[orientation] : 0;
  const safeArea = device.safeArea[orientation];
  const keyboardHeight = device.keyboardHeight[orientation];

  return {
    screen,
    edge,
    body: { width: screen.width + edge.width * 2, height: screen.height + edge.height * 2 },
    viewport: { width: screen.width, height: screen.height - statusBarHeight },
    statusBarHeight,
    safeArea: statusBarHeight ? { ...safeArea, top: 0 } : safeArea,
    keyboardHeight: Math.min(keyboardHeight, screen.height * KEYBOARD_MAX_SHARE),
  };
}

export function getFitScale(workspace, body) {
  if (!workspace) return 1;
  return Math.min(1, workspace.width / body.width, workspace.height / body.height);
}

export function getPageInset(workspace, { body, edge, statusBarHeight }, scale) {
  const inline = Math.max(0, workspace.width - body.width * scale) / 2;
  const block = Math.max(0, workspace.height - body.height * scale) / 2;
  const left = workspace.left + inline + edge.width * scale;
  const bottom = workspace.top + block + edge.height * scale;
  return { top: bottom + statusBarHeight * scale, right: left, bottom, left };
}
