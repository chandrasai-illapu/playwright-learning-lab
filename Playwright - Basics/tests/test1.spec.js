import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  /* await page.goto("https://www.youtube.com/");
  await page.pause()
  let name = await page.getByRole('link', { name: 'YouT' }).textContent()
  expect.soft(name).$enctoBe('YouTube Hoe')
  await page.close() */
  await page.goto("https://qa-upm.devops.fds.com/")
});