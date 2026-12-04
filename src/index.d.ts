import type { CSSProperties, ReactElement, ReactNode } from 'react';

export type Orientation = 'portrait' | 'landscape';

export type DeviceId =
  'iphone-16-pro' | 'iphone-16-pro-max' | 'iphone-se' | 'galaxy-s25' | 'pixel-9' | 'ipad';

export interface Insets {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export interface Device {
  id: string;
  name: string;
  platform: 'ios' | 'android';
  screen: { width: number; height: number; radius: number; aspectRatio?: string };
  frame: {
    inline: number;
    block: number;
    band: number;
    radius: number;
    color: string;
    buttons: 'both' | 'right' | 'none';
  };
  openings: { width: number; height: number; top: number }[];
  statusBar: { height: Record<Orientation, number>; padding: number };
  safeArea: Record<Orientation, Insets>;
  keyboardHeight: Record<Orientation, number>;
  homeIndicator: { width: number; height: number; bottom: number } | null;
}

export interface DeviceLayout {
  /** How big the page is drawn: `1` is its real size. */
  scale: number;
  /** How far the page is from each edge of the container. */
  inset: Insets;
}

interface ContentProps {
  /** The website to show. It wins over `children`. */
  url?: string;
  /** Your own `<iframe>`, or React content. */
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export interface DeviceFrameProps extends ContentProps {
  /** `null` shows the content with no device around it, in the same iframe. */
  device?: DeviceId | Device | null;
  orientation?: Orientation;
  /** `null` fits the device to its container; `1` is its real size. */
  zoom?: number | null;
  showFrame?: boolean;
  showStatusBar?: boolean;
  /** React content sets this by itself. A website’s status bar is white unless you say. */
  statusBarColor?: string;
  /** Called when the page is drawn at another size or place in the container. */
  onLayout?: (layout: DeviceLayout) => void;
}

export interface DeviceEmulatorProps extends ContentProps {
  devices?: Device[];
}

export declare const DEVICES: Device[];

/** One device with your content on its screen. It fills its container. */
export declare function DeviceFrame(props: DeviceFrameProps): ReactElement;

/** A device with controls for its model, size, rotation, zoom and keyboard. */
export declare function DeviceEmulator(props: DeviceEmulatorProps): ReactElement;
