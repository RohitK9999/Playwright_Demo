import {expect} from '@playwright/test'
import { testData1 as test } from '../Fixtures/data.fixture'

test('User enrolled with Registration details', async({ page, user1}) =>{

    await page.goto("https://www.salesforce.com/form/signup/elf-v2-login/?d=70130000000Enus");

   

    await page.fill(`[name="UserFirstName"]`, user1.userFirstName);
    await page.fill(`[name="UserLastName"]`, user1.userLastName);
    
    await page.waitForTimeout(2000);


});