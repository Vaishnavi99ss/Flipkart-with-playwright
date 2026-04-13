import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {

 
await page.goto('https://www.flipkart.com/');
  await page.getByRole('button', { name: '✕' }).click();
  await page.getByRole('textbox', { name: 'Search for Products, Brands' }).click();
  await page.getByRole('textbox', { name: 'Search for Products, Brands' }).fill(' samsung mobiles');
  await page.waitForTimeout(2000);
  await page.getByRole('textbox', { name: 'Search for Products, Brands' }).press('Enter');
  await page.waitForTimeout(2000);

const page2Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Samsung M36 5G (Light Green,' }).click();

  await page.locator('._1psv1zeb9._1psv1ze0._7dzyg20 > div > .css-g5y9jx > svg').click();
  await page.getByRole('link', { name: 'Cart 1 Cart' }).click();

 
  

   
});