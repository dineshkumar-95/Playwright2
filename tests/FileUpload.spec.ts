import{test, Page, expect, Download, FileChooser} from "@playwright/test";

import path from 'path';
import fs from 'fs';
const RESOURCES_DIR = path.resolve(__dirname, '../src/resources');



test('file upload - setInputFiles',{'tag':'@smoke'}, async ({page})=>{
    test.skip();
    await page.goto("https://app.thetestingacademy.com/playwright/widgets/upload-download");
    const ele1 = page.locator('#multi-upload');
    const path1 = path.join(RESOURCES_DIR, 'test1.csv');
    const path2 = path.join(RESOURCES_DIR, 'test2.csv');
    await ele1.setInputFiles([path1, path2])
    await page.waitForTimeout(10000);

})

test('file upload - waitForEvent-filechooser',{'tag':'@smoke'}, async ({page})=>{
    test.skip();
    await page.goto("https://app.thetestingacademy.com/playwright/widgets/upload-download");
    const ele1 = page.locator('#multi-upload');
    const path1 = path.join(RESOURCES_DIR, 'test1.csv');
    const path2 = path.join(RESOURCES_DIR, 'test2.csv');

    const fileChooserPromise:Promise<FileChooser> = page.waitForEvent('filechooser');
    await ele1.click();
    const fileChooser:FileChooser = await fileChooserPromise;


    await fileChooser.setFiles([path1, path2]);
    // await ele1.setInputFiles([path1, path2])
    await page.waitForTimeout(10000);

})

test('file download - waitForEvent-download',{'tag':'@smoke'}, async ({page})=>{
    // test.skip();
    await page.goto("https://app.thetestingacademy.com/playwright/widgets/upload-download");
    const ele1 = page.locator('#dl-text-btn');

    const DOWNLOADS_DIR = path.resolve(__dirname, '../test-results');


    const fileDownloadPromise:Promise<Download> = page.waitForEvent('download');
    await ele1.click();
    const fileDownload:Download = await fileDownloadPromise;

    const savedFilePath = path.join(DOWNLOADS_DIR, `test_${Date.now()}.txt`);
    // const savedFilePath = path.join(DOWNLOADS_DIR, fileDownload.suggestedFilename());
  await fileDownload.saveAs(savedFilePath);

  //  Verify the downloaded file exists
  expect(fs.existsSync(savedFilePath)).toBeTruthy();

    await page.waitForTimeout(10000);

})

test('file download - Promise.all - waitForEvent-download',{'tag':'@smoke'}, async ({page})=>{
    // test.skip();
    await page.goto("https://app.thetestingacademy.com/playwright/widgets/upload-download");
    const ele1 = page.locator('#dl-text-btn');

    const DOWNLOADS_DIR = path.resolve(__dirname, '../test-results');


    const [fileDownload] = await Promise.all([
        page.waitForEvent('download'),
        ele1.click()
    ])

    const savedFilePath = path.join(DOWNLOADS_DIR, `test_${Date.now()}.txt`);
    // const savedFilePath = path.join(DOWNLOADS_DIR, fileDownload.suggestedFilename());
  await fileDownload.saveAs(savedFilePath);

  //  Verify the downloaded file exists
  expect(fs.existsSync(savedFilePath)).toBeTruthy();

    await page.waitForTimeout(1000);

})