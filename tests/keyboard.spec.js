import { expect } from '@playwright/test';
import { test } from './emulator.js';

const isOpen = (emulator) => expect(emulator.keyboard).toHaveAttribute('data-open', 'true');
const isClosed = (emulator) => expect(emulator.keyboard).toHaveAttribute('data-open', 'false');

test('types, capitalises and deletes in a React input', async ({ emulator }) => {
  await emulator.tap('#note');
  await emulator.type('hi ');
  await emulator.press('shift', 'b', 'o', 'shift', 'shift', 'x', 'y', 'shift', 'backspace');
  await emulator.press('numbers', '4', 'symbols', '€', 'letters', 'z');
  await expect(emulator.app.locator('#note')).toHaveValue('hi BoX4€z');
  await expect(emulator.app.locator('#draft')).toHaveText('hi BoX4€z');
});

test('enter submits a form and adds a line to a textarea', async ({ emulator }) => {
  await emulator.tap('#note');
  await emulator.type('milk');
  await emulator.press('enter');
  await expect(emulator.app.locator('#notes')).toHaveText('milk');
  await isOpen(emulator);

  await emulator.press('a');
  await emulator.page.getByRole('button', { name: 'Hide keyboard' }).click();
  await isClosed(emulator);
  await emulator.tap('#message');
  await emulator.type('one');
  await emulator.press('enter');
  await emulator.type('two');
  await expect(emulator.app.locator('#message')).toHaveValue('one\ntwo');
});

test('the keys match the field', async ({ emulator }) => {
  await emulator.tap('#email');
  await emulator.type('a@b.c');
  await emulator.tap('#phone');
  await emulator.type('+49');
  await emulator.tap('#amount');
  await emulator.type('12.5');
  await emulator.tap('#rich');
  await emulator.type('hey');
  await expect(emulator.app.locator('#email')).toHaveValue('a@b.c');
  await expect(emulator.app.locator('#phone')).toHaveValue('+49');
  await expect(emulator.app.locator('#amount')).toHaveValue('12.5');
  await expect(emulator.app.locator('#rich')).toHaveText('hey');
});

test('the focused field stays above the keys', async ({ emulator }) => {
  for (const field of ['#message', '#composer']) {
    await emulator.tap(field);
    await isOpen(emulator);
    await expect.poll(() => emulator.isAboveKeyboard(field)).toBe(true);
    await emulator.toolbar('Landscape').click();
    await expect.poll(() => emulator.isAboveKeyboard(field)).toBe(true);
    await emulator.toolbar('Portrait').click();
    await emulator.page.getByRole('button', { name: 'Hide keyboard' }).click();
    await isClosed(emulator);
  }
});

test('opens for text fields only, and closes when focus goes', async ({ emulator, page }) => {
  await emulator.tap('#locked');
  await isClosed(emulator);
  await emulator.tap('#note');
  await isOpen(emulator);
  await page.locator('.de-workspace').click({ position: { x: 6, y: 6 } });
  await isClosed(emulator);

  await emulator.tap('#code');
  await emulator.press('a', 'enter');
  await expect(emulator.app.locator('#thanks')).toBeVisible();
  await isClosed(emulator);
});

test('the toolbar shows it again on the last field', async ({ emulator, page }) => {
  await emulator.tap('#email');
  await isOpen(emulator);
  await page.getByRole('switch', { name: 'Keyboard' }).click();
  await isClosed(emulator);
  await page.getByRole('switch', { name: 'Keyboard' }).click();
  await emulator.type('q');
  await expect(emulator.app.locator('#email')).toHaveValue('q');
});

test('holding backspace keeps deleting until it is released', async ({ emulator, page }) => {
  await emulator.tap('#note');
  await emulator.type('abcdefgh');
  await emulator.keyboard.locator('[data-key=backspace]').hover();
  await page.mouse.down();
  await expect.poll(() => emulator.app.locator('#note').inputValue()).toMatch(/^.{0,4}$/);
  await page.mouse.up();
  const left = await emulator.app.locator('#note').inputValue();
  await page.waitForTimeout(300);
  await expect(emulator.app.locator('#note')).toHaveValue(left);
});
