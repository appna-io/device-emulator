import { expect, test } from '@playwright/test';

const SITE = `<!doctype html>
<meta charset="utf-8">
<p></p>
<script>
  const show = () => (document.querySelector('p').textContent = innerWidth + ' × ' + innerHeight);
  addEventListener('resize', show);
  show();
  parent.postMessage('loaded', '*');
</script>`;

test.beforeEach(({ page }) =>
  page.route('https://site.test/**', (route) =>
    route.fulfill({ contentType: 'text/html', body: SITE }),
  ),
);

const size = (page) => page.frameLocator('iframe').locator('p');

test('shows a website at the device’s size', async ({ page }) => {
  await page.goto('/tests/frame/?url=https://site.test/');
  await expect(size(page)).toHaveText('402 × 812');
});

test('keeps your own iframe, and never reloads it when the device goes', async ({ page }) => {
  await page.goto('/tests/frame/?content=iframe');
  await expect(size(page)).toHaveText('402 × 812');
  await page.getByRole('button', { name: 'Switch' }).click();
  await expect(size(page)).toHaveText('1000 × 700');
  await page.getByRole('button', { name: 'Switch' }).click();
  await expect(size(page)).toHaveText('402 × 812');

  const messages = await page.evaluate(() => window.messages.filter((data) => data === 'loaded'));
  expect(messages).toHaveLength(1);
});

test('renders React content, with the keyboard', async ({ page }) => {
  await page.goto('/tests/frame/?content=react');
  const note = page.frameLocator('iframe').locator('#note');
  await note.focus();
  await page.locator('.de-key[data-key=a]').click();
  await expect(note).toHaveValue('a');
});

test('loads web addresses only', async ({ page }) => {
  await page.goto(`/tests/frame/?url=${encodeURIComponent('javascript:parent.hacked=true')}`);
  await expect(page.locator('iframe')).toBeAttached();
  await expect(page.locator('iframe')).not.toHaveAttribute('src');
  expect(await page.evaluate(() => window.hacked)).toBeUndefined();
});

const resize = (page, width, height) =>
  page.evaluate((size) => Object.assign(document.querySelector('#container').style, size), {
    width: `${width}px`,
    height: `${height}px`,
  });

test('without a device, the iframe is always as big as its container', async ({ page }) => {
  await page.goto('/tests/frame/?content=iframe');
  await page.getByRole('button', { name: 'Switch' }).click();
  await expect(size(page)).toHaveText('1000 × 700');

  const shown = await page.evaluate(() => {
    const { style } = document.querySelector('#container');
    Object.assign(style, { width: '640px', height: '500px' });
    const { width, height } = document.querySelector('iframe').getBoundingClientRect();
    return [width, height];
  });
  expect(shown).toEqual([640, 500]);
});

test('the device follows its container at once', async ({ page }) => {
  await page.goto('/tests/frame/?content=iframe');
  await expect(size(page)).toHaveText('402 × 812');
  await resize(page, 1000, 500);

  const scaling = await page.evaluate(async () => {
    const stage = document.querySelector('.de-stage');
    while (stage.offsetHeight > 500) await new Promise(requestAnimationFrame);
    return document
      .getAnimations()
      .filter(({ transitionProperty }) => transitionProperty === 'scale');
  });
  expect(scaling).toHaveLength(0);
});

async function expectLayoutToMatchPage(page) {
  const { layout, shown } = await page.evaluate(async () => {
    await Promise.allSettled(document.getAnimations().map(({ finished }) => finished));
    const frame = document.querySelector('iframe');
    const inner = frame.getBoundingClientRect();
    const outer = document.querySelector('#container').getBoundingClientRect();
    return {
      layout: { scale: window.layout.scale, ...window.layout.inset },
      shown: {
        scale: inner.width / frame.offsetWidth,
        top: inner.top - outer.top,
        right: outer.right - inner.right,
        bottom: outer.bottom - inner.bottom,
        left: inner.left - outer.left,
      },
    };
  });
  for (const [name, value] of Object.entries(shown)) expect(layout[name]).toBeCloseTo(value, 1);
}

for (const dir of ['ltr', 'rtl']) {
  test(`tells how big and where its page is drawn (${dir})`, async ({ page }) => {
    const scale = () => page.evaluate(() => window.layout.scale);

    await page.goto(`/tests/frame/?content=iframe&dir=${dir}`);
    await expect(size(page)).toHaveText('402 × 812');
    await expectLayoutToMatchPage(page);

    await resize(page, 300, 900);
    await expect.poll(scale).toBeCloseTo(0.58, 2);
    await expectLayoutToMatchPage(page);

    await page.getByRole('button', { name: 'Switch' }).click();
    await expect.poll(scale).toBe(1);
    await expectLayoutToMatchPage(page);
  });
}
