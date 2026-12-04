import { DEVICES, DeviceEmulator, DeviceFrame } from '@appna/device-emulator';

export const valid = (
  <>
    <DeviceFrame url="https://appna.io" />
    <DeviceFrame device="pixel-9" orientation="landscape" zoom={1} statusBarColor="#123">
      <iframe title="Site" src="https://appna.io" />
    </DeviceFrame>
    <DeviceFrame device={null} onLayout={({ scale, inset }) => inset.bottom / scale}>
      <p>React</p>
    </DeviceFrame>
    <DeviceEmulator devices={[...DEVICES, { ...DEVICES[0], id: 'mine' }]} style={{ height: 600 }} />
  </>
);

// @ts-expect-error: not a device
export const unknownDevice = <DeviceFrame device="nokia-3310" />;
