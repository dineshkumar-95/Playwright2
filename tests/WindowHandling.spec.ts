import{test, Page, expect} from "@playwright/test";

import path from 'path';
import fs from 'fs';
const RESOURCES_DIR = path.resolve(__dirname, '../src/resources');



test('window handling',{'tag':'@smoke'}, async ({page,context})=>{
    
    await page.goto("https://demoqa.com/browser-windows");
    const ele1 = page.getByText('New Window',{exact:true});
    const new_tab = page.getByText('New Tab',{exact:true});

    //this is window
    const[windows] = await Promise.all([
        page.waitForEvent('popup'),
        ele1.click()
    ])

    //this is tab - bot handled by popup only
    const new_tab_promise = page.waitForEvent('popup');
    await new_tab.click();
    await new_tab_promise;


    const allPages:Page[] = context.pages();    
    for(const newPage of allPages){
        const title = await newPage.title();
        const url = newPage.url();
        console.log('**url**:-'+url);
        if(url.includes('demoqa.com/sample')){
            const ele2 = newPage.locator('#sampleHeading');
            await expect(ele2).toBeVisible();
            await expect(ele2).toHaveText("This is a sample page");
            console.log(await ele2.innerText())
        }
    }
    await page.waitForTimeout(1000);

})