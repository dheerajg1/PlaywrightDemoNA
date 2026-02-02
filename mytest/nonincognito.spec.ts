import {expect, test} from '@playwright/test'
import { firefox, webkit, chromium } from '@playwright/test'
import type {Page, Locator, BrowserContext} from '@playwright/test'

test('open non incognito browser for tests', async()=>{
    const browser:BrowserContext = await chromium.launchPersistentContext('', {headless: false, colorScheme: 'dark'});
    //const page:Page = await browser.newPage();

    const pages = await browser.pages();
    const page = pages[0];

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    await expect(page.getByRole('heading', {name: 'Register Account'})).toBeVisible();

})