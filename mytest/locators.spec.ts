import {expect, test} from "@playwright/test";
import type {Browser, Page, Locator} from "@playwright/test";
import { chromium, webkit, firefox } from "@playwright/test";
import { randomFill } from "node:crypto";

test('user registration test', async()=>{
    
    const browser:Browser = await chromium.launch({headless: false});
    const page:Page = await browser.newPage();

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

    //1.ID
    const firstName:Locator = page.locator('id=input-firstname');
    const lastName:Locator = page.locator('id=input-lastname')
    await firstName.fill('dhee1');
    await lastName.fill('test1');
    
    //2.Class
    const logo:Locator = page.locator('.img-responsive')
    const logoExist = await logo.isEnabled();
    console.log('logo status : ', logoExist)

    //3.Text Selector
    //h1 element
    const sectionHeader:Locator = page.locator('text=Register Account')
    const headerStatus = await sectionHeader.isEnabled();
    console.log('header status : ', headerStatus)

    //link
    const forgotPwdLink:Locator = page.locator('text=Forgotten Password')
    const forgotPwdLinkExist = await forgotPwdLink.isEnabled();
    console.log('forgotPwdLink : ', forgotPwdLinkExist)

    //continue Btn
    const continueBtn:Locator = page.locator('text=Continue')
    const continueBtnExist = await continueBtn.isEnabled();
    console.log('continueBtn : ', continueBtnExist)

    //4.css
    const email:Locator = page.locator('css=input#input-email')
    const telephone:Locator = page.locator('input[name="telephone"]')
    const privacyTerms:Locator = page.locator('input[type="checkbox"]')

    await email.fill('dhee@test.com');
    await telephone.fill('12345');
    await privacyTerms.click()

    //5.xpath
    const password:Locator = page.locator('xpath=//input[@id="input-password"]');
    const confirmPassword: Locator = page.locator('//input[@name="confirm"]')

    await password.fill('test1');
    await confirmPassword.fill('test1')
});