    import {expect, test} from '@playwright/test'
    import { firefox, webkit, chromium } from '@playwright/test'
    import type {Page, Locator, Browser} from '@playwright/test'
    
test('user registration test', async()=>{
    
    const browser:Browser = await chromium.launch({headless: false});
    const page:Page = await browser.newPage();

    await page.goto('https://www.orangehrm.com/en/30-day-free-trial');
    
    await page.locator('form#Form_getForm >> #Form_getForm_Name').fill('Dheeraj Gangalakurthi');
    await page.locator('form#Form_getForm >> text=Get Your Free Trial').click()
    
});