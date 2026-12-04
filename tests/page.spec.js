import { expect } from '@playwright/test';
import { test } from './emulator.js';

test('the host theme reaches the app and the status bar', async ({ emulator, page }) => {
  await expect(emulator.statusBar).toHaveCSS('background-color', 'rgb(20, 30, 90)');
  await page.evaluate(() => document.documentElement.setAttribute('data-theme', 'dark'));
  await expect(emulator.app.locator('header')).toHaveCSS('background-color', 'rgb(255, 250, 230)');
  await expect(emulator.statusBar).toHaveCSS('background-color', 'rgb(255, 250, 230)');
});

test('safe-area insets are the device’s own', async ({ emulator }) => {
  const footer = emulator.app.locator('footer');
  await expect(footer).toHaveCSS('padding-bottom', '34px');
  await emulator.selectDevice('iPhone SE');
  await expect(footer).toHaveCSS('padding-bottom', '0px');
});

test('links and plain forms never unload the app', async ({ emulator, page }) => {
  await emulator.tap('#plain');
  await emulator.type('a');
  await emulator.press('enter');
  await expect(emulator.app.locator('#plain')).toHaveValue('a');

  const popup = page.waitForEvent('popup');
  await page.getByRole('button', { name: 'Hide keyboard' }).click();
  await emulator.tap('#leave');
  expect((await popup).url()).toContain('/elsewhere');

  await emulator.tap('#jump');
  await expect.poll(() => emulator.inApp(() => scrollY)).toBeGreaterThan(100);
  expect(await page.evaluate(() => scrollY)).toBe(0);
  await expect(emulator.app.locator('#plain')).toHaveValue('a');
});
