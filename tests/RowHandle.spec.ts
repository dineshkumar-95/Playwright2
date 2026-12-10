import { createTest } from "../src/fixtures/index"
import { urlConstants } from "../src/utils/UiConstants"

const test = createTest(async ({ siteContext, apiContext, authPage, pageRegistry }) => {
    console.log('*************** FileSetUP - Execution Started ************');
    console.log('*************** FileSetUP - siteContext:appUrl ************:-' + siteContext.appUrl);
    console.log('*************** FileSetUP - Execution Finished ************');

});


test("RowHandle - scenario1", async ({ siteContext, authPage, pageRegistry }) => {
 
console.log('*************** RowHandle - scenario1 - Execution Started ************');
    await authPage.goto(siteContext.siteUrl + urlConstants.CUSTOMER_INDEX_PAGE);
    await pageRegistry.customersIndexPage().waitForCustomerIndexPageLoad();
    await authPage.waitForTimeout(5000);
    await pageRegistry.customersIndexPage().clickThreeDot('Azz6ssVaxPXPqIlc');
    await authPage.waitForTimeout(10000);

console.log('*************** RowHandle - scenario1 - Execution Finished ************');
})