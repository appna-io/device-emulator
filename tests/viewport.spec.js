import { expect } from '@playwright/test';
import { test } from './emulator.js';

const VIEWPORTS = {
  'iPhone 16 Pro': '402 × 812',
  'iPhone 16 Pro Max': '440 × 894',
  'iPhone SE': '375 × 647',
  'Samsung Galaxy S25': '360 × 744',
  'Google Pixel 9': '412 × 872',
  iPad: '820 × 1156',
  'Custom Device': '390 × 808',
};

test('each device gives the app its own viewport', async ({ emulator }) => {
  for (const [name, size] of Object.entries(VIEWPORTS)) {
    await emulator.selectDevice(name);
    await expect.poll(emulator.viewport).toBe(size);
  }
});

test('breakpoints follow the device, and zoom leaves them alone', async ({ emulator, page }) => {
  const breakpoint = () =>
    emulator.inApp(
      () => getComputedStyle(document.querySelector('#breakpoint'), '::before').content,
    );

  await expect.poll(breakpoint).toBe('"phone"');
  await page.getByRole('button', { name: 'Zoom in' }).click();
  await expect.poll(emulator.viewport).toBe('402 × 812');
  await emulator.toolbar('Landscape').click();
  await expect.poll(emulator.viewport).toBe('874 × 402');
  await expect.poll(breakpoint).toBe('"tablet"');
});

test('turning the status bar off gives the app the full screen', async ({ emulator }) => {
  await emulator.toolbar('Status bar').last().click();
  await expect.poll(emulator.viewport).toBe('402 × 874');
});

test('a custom size applies, is clamped, and gives way to a preset', async ({ emulator, page }) => {
  await page.getByLabel('Width').fill('500');
  await page.getByLabel('Height').fill('700');
  await expect.poll(emulator.viewport).toBe('500 × 664');
  await page.getByLabel('Width').fill('99');
  await page.getByLabel('Width').press('Enter');
  await expect(page.getByLabel('Width')).toHaveValue('240');

  await page.getByLabel('Width').fill('600');
  await emulator.selectDevice('iPad');
  await expect(page.getByLabel('Width')).toHaveValue('820');
  await expect.poll(emulator.viewport).toBe('820 × 1156');
});

test('reloading resets the app, changing the device does not', async ({ emulator }) => {
  await emulator.tap('#note');
  await emulator.type('hi');
  await emulator.selectDevice('iPad');
  await emulator.toolbar('Device frame').click();
  await expect(emulator.app.locator('#note')).toHaveValue('hi');
  await emulator.toolbar('Reload preview').click();
  await expect(emulator.app.locator('#note')).toHaveValue('');
});
