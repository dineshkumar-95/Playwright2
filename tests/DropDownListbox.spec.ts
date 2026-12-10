import { createTest } from "../src/fixtures/index"
import { urlConstants } from "../src/utils/UiConstants"

const test = createTest(async ({ siteContext, apiContext, authPage, pageRegistry }) => {
    console.log('*************** FileSetUP - Execution Started ************');
    console.log('*************** FileSetUP - siteContext:appUrl ************:-' + siteContext.appUrl);
    console.log('*************** FileSetUP - Execution Finished ************');

});


test("DropDown - scenario1", async ({ siteContext, authPage, pageRegistry }) => {
 
console.log('*************** DropDown - scenario1 - Execution Started ************');
    await authPage.goto(siteContext.siteUrl + urlConstants.CREATE_NEW_CUSTOMER_PAGE);
    await pageRegistry.createCustomerPage().waitForCreateCustomerPageLoad();
    await authPage.waitForTimeout(5000);
    await pageRegistry.createCustomerPage().selectCountry('Fiji');
    await authPage.waitForTimeout(10000);
    await pageRegistry.createCustomerPage().selectCountry('Bhutan');

console.log('*************** DropDown - scenario1 - Execution Finished ************');
})