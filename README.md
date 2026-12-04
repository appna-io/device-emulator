# Device Emulator

See any website or React app on a phone or tablet, with an on-screen keyboard that types. Made by
[AppNA](https://appna.io).

**[Try the demo](https://appna-io.github.io/device-emulator/)**

```bash
npm install @appna/device-emulator
```

## Put something on a device

```jsx
import { DeviceFrame } from '@appna/device-emulator';

<DeviceFrame url="https://appna.io" />

<DeviceFrame device="pixel-9">
  <iframe title="My site" src="https://appna.io" />
</DeviceFrame>

<DeviceFrame device="ipad" orientation="landscape">
  <App />
</DeviceFrame>
```

Use `url` for a website, your own `<iframe>` when you need to control it, or React content. The device
fits its container, so give the container a height.

| Prop                         | Default              | What it does                                                 |
| ---------------------------- | -------------------- | ------------------------------------------------------------ |
| `device`                     | `'iphone-16-pro'`    | A device's id, a device of your own, or `null` for no device |
| `orientation`                | `'portrait'`         | `'portrait'` or `'landscape'`                                |
| `zoom`                       | fits the container   | `1` is the device's real size                                |
| `showFrame`, `showStatusBar` | `true`               | The phone's body, and its clock and battery                  |
| `statusBarColor`             | white, for a website | The colour behind the clock. React content sets it by itself |
| `onLayout`                   |                      | Called with the page's scale and its distance from each edge |

Changing `device` to `null` and back keeps the same iframe, so the page never reloads.

The ids are `iphone-16-pro`, `iphone-16-pro-max`, `iphone-se`, `galaxy-s25`, `pixel-9` and `ipad`.
[src/devices.js](src/devices.js) shows what a device of your own needs.

## Add the controls

`DeviceEmulator` is the same device with controls for its model, size, rotation, zoom and keyboard. It
takes the same `url` or children, and fills the window's height unless you pass a `style`.

```jsx
import { DeviceEmulator } from '@appna/device-emulator';

<DeviceEmulator url="https://appna.io" />;
```

## Limits

- Some websites, like Google and GitHub, don't allow other pages to show them. They stay blank.
- The on-screen keyboard types into React content only. Browsers block typing into another website.
- JavaScript in React content that reads `window` or `document` gets your page, so `window.innerWidth`
  and `matchMedia` don't follow the device. CSS does.

## How it works

- **Real viewport.** The content is in an iframe of the device's size, so breakpoints, `vh` units and
  fixed elements follow the device. Zoom only scales the picture.
- **React content.** It renders into that iframe through a portal. Your page's stylesheets and `<html>`
  attributes are copied in and kept in sync, and `env(safe-area-inset-*)` gets the device's insets.
- **Status bar.** While it is on, the content gets the height below it.
- **Fit.** The device follows its container at once. Only a new device, zoom or rotation animates. A hidden
  container keeps its last size.
- **Light and dark.** On a device, the content follows the computer's mode, not your page's. Chrome and
  Safari always do that for a website in a frame, so this keeps the status bar in step with it.
- **Keyboard.** Opening it shrinks what is visible, not the page, so the layout doesn't jump.

## Development

```bash
npm install
npx playwright install
npm run dev   # the demo, on http://localhost:4777
npm test      # Chromium, Firefox and WebKit
```

A push to `main` that changes the package publishes its next patch version. Put `[skip publish]` in the
commit message to hold it back. Every push updates the demo.

## License

MIT © 2026 [AppNA.io](https://appna.io)
