import {expect, test} from "@playwright/test";
import type {Browser, Page, Locator} from "@playwright/test";
import { chromium, webkit, firefox } from "@playwright/test";

test('user registration test', async()=>{
    
    const browser:Browser = await chromium.launch({headless: false});
    const page:Page = await browser.newPage();

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

    const firstName:Locator = page.locator('#input-firstname');
    const lastName:Locator = page.locator('#input-lastname');
    const email:Locator = page.locator('#input-email');
    const telephone:Locator = page.locator('#input-telephone');
    const pwd:Locator = page.locator('#input-password');
    const confirmPwd:Locator = page.locator('#input-confirm');
    const subscribeNo:Locator = page.locator('input[value="0"]');
    const agreePrivacy:Locator = page.locator("input[value='1'][name='agree']")

    await firstName.fill('playwright3');
    await lastName.fill('test3');
    await email.fill('ptest3@mail.com');
    await telephone.fill('9876543210');
    await pwd.fill('ptest1');
    await confirmPwd.fill('ptest1');
    await subscribeNo.check();
    await agreePrivacy.click();

    const continueReg = page.locator("input[value='Continue']")
    await continueReg.click();

    const registrationMsgElement:Locator = page.locator("//*[@id='content']/h1");
    const regSuccessMsg = await registrationMsgElement.innerText()

    console.log('Registration success : ', regSuccessMsg);
    const expectedRegMsg = 'Your Account Has Been Created!';

    //expect(regSuccessMsg).toHaveText(expectedRegMsg);
    expect(regSuccessMsg).toEqual(expectedRegMsg);
    await browser.close();

});