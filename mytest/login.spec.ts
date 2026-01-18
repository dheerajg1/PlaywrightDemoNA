import { expect, test } from '@playwright/test';
import type { Browser, BrowserContext, Page } from '@playwright/test';
import { webkit, chromium, firefox } from '@playwright/test';

test('login test', async()=>{
    const browser:Browser = await chromium.launch({headless: false, channel: 'chrome'});

    //browser context1
    const browserContext1:BrowserContext = await browser.newContext();
    const page1:Page =  await browser.newPage();

    //browser context2
    const browserContext2:BrowserContext = await browser.newContext();
    const page2:Page =  await browser.newPage();

    //bc1
    page1.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/login");

    const email1 = page1.locator('#input-email');
    const password1 = page1.locator('#input-password');
    const loginButton1 = page1.locator('[value="Login"]');

    await email1.fill('pwtest@opencart.com');
    await password1.fill('playwright@123');
    await loginButton1.click();

    const title1 = await page1.title()
    console.log('Page title : ', title1)

    expect(title1).toEqual('My Account')

    //bc2
    page2.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/login");

    const email2 = page2.locator('#input-email');
    const password2 = page2.locator('#input-password');
    const loginButton2 = page2.locator('[value="Login"]');

    await email2.fill('ptest3@mail.com');
    await password2.fill('ptest1');
    await loginButton2.click();

    const title2 = await page2.title()
    console.log('Page title : ', title2)

    expect(title2).toEqual('My Account')

    //await page.screenshot({path: 'homepage.png'})
    // await browser.close();

    await browserContext1.close();
    await browserContext2.close();
    await browser.close();
    // await new Promise(()=>{})

})