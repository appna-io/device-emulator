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
