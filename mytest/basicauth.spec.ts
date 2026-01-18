import { expect, test } from "@playwright/test"
import { chromium, webkit, firefox } from "@playwright/test"
import type {Browser, Page, Locator, BrowserContext} from '@playwright/test'

test('Basic auth test', async()=>{

    const browser:Browser = await chromium.launch({headless:false});
    const browserContext:BrowserContext = await browser.newContext();
    const page:Page = await browserContext.newPage();

    const username = 'admin';
    const password = 'admin';
    const authHeader = 'Basic ' + btoa(username+':'+password);
    console.log('AuthHeader ### : ' + authHeader)
    page.setExtraHTTPHeaders({Authorization: authHeader});

    await page.goto('https://the-internet.herokuapp.com/basic_auth');

    // await new Promise(()=>{})
    await page.close();
    await browser.close();

})