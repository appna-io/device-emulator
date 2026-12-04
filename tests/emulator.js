import { test as base } from '@playwright/test';

class Emulator {
  constructor(page) {
    this.page = page;
    this.app = page.frameLocator('iframe');
    this.keyboard = page.locator('.de-keyboard');
    this.statusBar = page.locator('.de-status-bar');
  }

  async open() {
    await this.page.goto('/tests/app/');
    await this.app.locator('#note').waitFor();
  }

  inApp(callback, argument) {
    return this.app.locator('html').evaluate(
      (_, [source, value]) => {
        return new Function(`return (${source})`)()(value);
      },
      [String(callback), argument],
    );
  }

  viewport = () => this.inApp(() => `${innerWidth} × ${innerHeight}`);

  async tap(selector) {
    const point = await this.page.evaluate(async (target) => {
      await Promise.allSettled(document.getAnimations().map(({ finished }) => finished));
      const frame = document.querySelector('iframe');
      const field = frame.contentDocument.querySelector(target);
      const { innerHeight } = frame.contentWindow;
      const { top } = field.getBoundingClientRect();
      const isOutside = top < 60 || top > innerHeight - 60;
      if (isOutside) frame.contentWindow.scrollBy(0, top - innerHeight + 120);
      const inner = field.getBoundingClientRect();
      const outer = frame.getBoundingClientRect();
      const scale = outer.width / frame.offsetWidth;
      return [outer.left + (inner.left + 8) * scale, outer.top + (inner.top + 8) * scale];
    }, selector);
    await this.page.mouse.click(...point);
  }

  async press(...keys) {
    for (const key of keys)
      await this.keyboard.locator(`[data-key=${JSON.stringify(key)}]`).click();
  }

  type(text) {
    return this.press(...Array.from(text, (letter) => (letter === ' ' ? 'space' : letter)));
  }

  selectDevice(name) {
    return this.page.getByRole('button', { name: new RegExp(`^${name}\\s*\\d`) }).click();
  }

  toolbar(name) {
    return this.page.getByRole('toolbar', { name: 'Emulator controls' }).getByText(name);
  }

  isAboveKeyboard = (selector) =>
    this.page.evaluate((target) => {
      const frame = document.querySelector('iframe');
      const outer = frame.getBoundingClientRect();
      const scale = outer.width / frame.offsetWidth;
      const field = frame.contentDocument.querySelector(target).getBoundingClientRect();
      const keyboard = document.querySelector('.de-keyboard').getBoundingClientRect();
      const display = document.querySelector('.de-display').getBoundingClientRect();
      const isInsideScreen = keyboard.top > display.top && keyboard.bottom <= display.bottom + 1;
      const isCovered = outer.top + field.bottom * scale > keyboard.top;
      return isInsideScreen && !isCovered && outer.top + field.top * scale >= display.top;
    }, selector);
}

export const test = base.extend({
  emulator: async ({ page }, use) => {
    const emulator = new Emulator(page);
    await emulator.open();
    await use(emulator);
  },
});
