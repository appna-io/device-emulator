const insets = (top, right, bottom, left) => ({ top, right, bottom, left });

export const DEVICES = [
  {
    id: 'iphone-16-pro',
    name: 'iPhone 16 Pro',
    platform: 'ios',
    screen: { width: 402, height: 874, radius: 62, aspectRatio: '9 / 19.5' },
    frame: { inline: 11, block: 11, band: 4, radius: 73, color: '#a9a39a', buttons: 'both' },
    openings: [{ width: 126, height: 37, top: 14 }],
    statusBar: { height: { portrait: 62, landscape: 0 }, padding: 30 },
    safeArea: { portrait: insets(62, 0, 34, 0), landscape: insets(0, 62, 21, 62) },
    keyboardHeight: { portrait: 300, landscape: 205 },
    homeIndicator: { width: 140, height: 5, bottom: 8 },
  },
  {
    id: 'iphone-16-pro-max',
    name: 'iPhone 16 Pro Max',
    platform: 'ios',
    screen: { width: 440, height: 956, radius: 62, aspectRatio: '9 / 19.5' },
    frame: { inline: 10, block: 10, band: 4, radius: 72, color: '#bca28c', buttons: 'both' },
    openings: [{ width: 126, height: 37, top: 14 }],
    statusBar: { height: { portrait: 62, landscape: 0 }, padding: 38 },
    safeArea: { portrait: insets(62, 0, 34, 0), landscape: insets(0, 62, 21, 62) },
    keyboardHeight: { portrait: 306, landscape: 205 },
    homeIndicator: { width: 152, height: 5, bottom: 8 },
  },
  {
    id: 'iphone-se',
    name: 'iPhone SE',
    platform: 'ios',
    screen: { width: 375, height: 667, radius: 0, aspectRatio: '9 / 16' },
    frame: { inline: 24, block: 106, band: 4, radius: 58, color: '#d8d3c8', buttons: 'both' },
    openings: [
      { width: 64, height: 7, top: -57 },
      { width: 66, height: 66, top: 687 },
    ],
    statusBar: { height: { portrait: 20, landscape: 0 }, padding: 4 },
    safeArea: { portrait: insets(0, 0, 0, 0), landscape: insets(0, 0, 0, 0) },
    keyboardHeight: { portrait: 258, landscape: 198 },
    homeIndicator: null,
  },
  {
    id: 'galaxy-s25',
    name: 'Samsung Galaxy S25',
    platform: 'android',
    screen: { width: 360, height: 780, radius: 36, aspectRatio: '9 / 19.5' },
    frame: { inline: 9, block: 9, band: 3, radius: 45, color: '#b4b8bd', buttons: 'right' },
    openings: [{ width: 18, height: 18, top: 9 }],
    statusBar: { height: { portrait: 36, landscape: 24 }, padding: 22 },
    safeArea: { portrait: insets(36, 0, 24, 0), landscape: insets(0, 0, 24, 36) },
    keyboardHeight: { portrait: 282, landscape: 200 },
    homeIndicator: { width: 108, height: 4, bottom: 10 },
  },
  {
    id: 'pixel-9',
    name: 'Google Pixel 9',
    platform: 'android',
    screen: { width: 412, height: 924, radius: 48, aspectRatio: '9 / 20' },
    frame: { inline: 18, block: 18, band: 4, radius: 66, color: '#d9d5cc', buttons: 'right' },
    openings: [{ width: 24, height: 24, top: 14 }],
    statusBar: { height: { portrait: 52, landscape: 28 }, padding: 28 },
    safeArea: { portrait: insets(52, 0, 24, 0), landscape: insets(0, 0, 24, 52) },
    keyboardHeight: { portrait: 292, landscape: 205 },
    homeIndicator: { width: 108, height: 4, bottom: 10 },
  },
  {
    id: 'ipad',
    name: 'iPad',
    platform: 'ios',
    screen: { width: 820, height: 1180, radius: 25, aspectRatio: '41 / 59' },
    frame: { inline: 52, block: 52, band: 4, radius: 77, color: '#c9ccd0', buttons: 'none' },
    openings: [],
    statusBar: { height: { portrait: 24, landscape: 24 }, padding: 12 },
    safeArea: { portrait: insets(0, 0, 20, 0), landscape: insets(0, 0, 20, 0) },
    keyboardHeight: { portrait: 330, landscape: 400 },
    homeIndicator: { width: 290, height: 5, bottom: 8 },
  },
];

export const CUSTOM_DEVICE = {
  id: 'custom',
  name: 'Custom Device',
  platform: 'android',
  screen: { width: 390, height: 844, radius: 40 },
  frame: { inline: 10, block: 10, band: 4, radius: 50, color: '#8c8c8c', buttons: 'none' },
  openings: [],
  statusBar: { height: { portrait: 36, landscape: 24 }, padding: 22 },
  safeArea: { portrait: insets(0, 0, 24, 0), landscape: insets(0, 0, 24, 0) },
  keyboardHeight: { portrait: 290, landscape: 205 },
  homeIndicator: { width: 108, height: 4, bottom: 10 },
};

export const CUSTOM_SIZE = { min: 240, max: 2560 };

const NO_INSETS = insets(0, 0, 0, 0);

export function createBareDevice({ width, height }) {
  return {
    ...CUSTOM_DEVICE,
    id: 'none',
    name: 'Preview',
    screen: { width, height, radius: 0 },
    frame: { inline: 0, block: 0, band: 0, radius: 0, color: 'transparent', buttons: 'none' },
    statusBar: { height: { portrait: 0, landscape: 0 }, padding: 0 },
    safeArea: { portrait: NO_INSETS, landscape: NO_INSETS },
    keyboardHeight: { portrait: 0, landscape: 0 },
    homeIndicator: null,
  };
}

export function findDevice(device) {
  if (typeof device !== 'string') return device;
  return DEVICES.find(({ id }) => id === device) ?? DEVICES[0];
}

export function createCustomDevice({ width, height } = CUSTOM_DEVICE.screen) {
  const aspectRatio = `${width} / ${height}`;
  return { ...CUSTOM_DEVICE, screen: { ...CUSTOM_DEVICE.screen, width, height, aspectRatio } };
}
