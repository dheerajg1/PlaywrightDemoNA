import {expect, test} from '@playwright/test';
import type {Browser, Page, Locator} from '@playwright/test'
import { chromium, firefox, webkit } from '@playwright/test';

test('role locator tests', async()=>{
    const browser: Browser = await chromium.launch({headless: false});
    const page: Page = await browser.newPage();

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

    await expect(page.getByRole('heading', {name: 'Register Account'})).toBeVisible();
    await expect(page.getByRole('link', {name: 'Forgotten Password'})).toBeVisible()
    await page.getByRole('radio', {name: 'Yes'}).click()
    await page.getByRole('checkbox').click();
    await page.getByRole('button', {name: 'Continue'}).click()
})