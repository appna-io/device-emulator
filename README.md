# Device Emulator

A React component that shows your app inside a phone or tablet frame, with an on-screen keyboard that
types into it.

## Use

```bash
npm install github:igbaryya/device-emulator
```

```jsx
import DeviceEmulator from 'device-emulator';

<DeviceEmulator>
  <App />
</DeviceEmulator>;
```

It fills the window's height. Pass `style={{ height: '100%' }}` to fit it into a container.

To add your own devices, pass a list: `devices={[...DEVICES, myDevice]}`. `DEVICES` is exported next to
the component, and [src/devices.js](src/devices.js) shows what a device needs.

## Development

```bash
npm install
npm run dev   # http://localhost:4777
npm test      # Chromium, Firefox and WebKit
```

The tests need Playwright's browsers: `npx playwright install`.

## How it works

- **Real viewport.** The app renders through a React portal into an iframe of the device's size, so CSS
  breakpoints, `vh` units and fixed elements follow the device. Zoom only scales the picture.
- **Same styles.** The host page's stylesheets and `<html>` attributes are copied into the iframe and
  kept in sync. `env(safe-area-inset-*)` is replaced with the selected device's insets.
- **Status bar.** While it is on, the app gets the height below it. Turn it off for the full screen.
- **Keyboard.** Opening it shrinks what is visible, not the page, so the layout doesn't jump. The
  focused field stays above the keys.

## Limits

- It previews React components, not a URL.
- JavaScript in the app that reads `window` or `document` gets the host page. `window.innerWidth`,
  `matchMedia` and portals to `document.body` don't follow the device. CSS does.
