// const {test} = require('@playwright/test');

// test('Browser context test',async ({browser})=>
// {
//   const context = browser.newContext();
//   const page = page.newPage();
//   await page.goto("https://www.google.com");
// });

// test('Browser test',async ({browser})=>
// {
//   const context = browser.newContext();
//   const page = page.newPage();
//   await page.goto("https://www.google.com");
// });

import { test, expect } from '@playwright/test';

test('basic test', async ({ page }) => {
  await page.goto('https://google.com');
  console.log(await page.title());
  await expect(page).toHaveTitle("Google");
});

test('login functionality', async ({ page }) => {
  await page.goto('URL');
  console.log(await page.title());
  await page.locator("input#username").fill("abc");
  await page.locator("input#password").fill("abc");
  await page.locator("[type=submit]").click();
  console.log(await page.locator("[style*=block]").textContent());
  await expect(page.locator("[style*=block]")).toHaveText('Incorrect username/password.');

});

