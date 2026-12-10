import { test, Page, expect, Dialog } from "@playwright/test";


test('Alert - page.on', { 'tag': '@smoke' }, async ({ page }) => {

    await page.goto("https://www.selenium.dev/selenium/web/alerts.html#");
    const ele1 = page.getByText('prompt happen');
    page.on('dialog', async (dialog) => {
        expect(dialog.type()).toBe('prompt');
        await page.waitForTimeout(1000);
        expect(dialog.message()).toBe('Enter something')
        await page.waitForTimeout(5000);
        dialog.accept('Dinesh');
    })
    await ele1.click();
    await page.waitForTimeout(10000);

})

test('Alert - page.once', { 'tag': '@smoke' }, async ({ page }) => {

    await page.goto("https://www.selenium.dev/selenium/web/alerts.html#");
    const ele1 = page.getByText('prompt happen');
    page.once('dialog', async (dialog) => {
        expect(dialog.type()).toBe('prompt');
        await page.waitForTimeout(1000);
        expect(dialog.message()).toBe('Enter something')
        await page.waitForTimeout(5000);
        dialog.accept('Dinesh');
    })
    await ele1.click();
    await page.waitForTimeout(10000);

})

test('Alert - waitforevent', { 'tag': '@smoke' }, async ({ page }) => {
    await page.goto("https://www.selenium.dev/selenium/web/alerts.html#");
    const ele1 = page.getByText('prompt happen');
    const dialogPromise = page.waitForEvent('dialog')
    ele1.click();
    const dialogp = await dialogPromise;
    await dialogp.accept('Dinesh')
    await page.waitForTimeout(1000);

})