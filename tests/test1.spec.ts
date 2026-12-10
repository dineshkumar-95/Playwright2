import { createTest } from "../src/fixtures/index"
import { urlConstants } from "../src/utils/UiConstants"

const test = createTest(async ({ siteContext, apiContext, authPage, pageRegistry }) => {
    console.log('*************** FileSetUP - Execution Started ************');
    console.log('*************** FileSetUP - siteContext:appUrl ************:-' + siteContext.appUrl);
    console.log('*************** FileSetUP - Execution Finished ************');

});


test("test1 - scenario1", async ({ siteContext, authPage, pageRegistry }) => {
console.log('*************** test1 - scenario1 - Execution Started ************');
    await authPage.goto(siteContext.appUrl + urlConstants.SITE_SELECT_PAGE);
    await pageRegistry.siteSelectPage().waitForSiteSelectPageLoad();
    await pageRegistry.siteSelectPage().clickTestSiteBtn();
    await pageRegistry.homePage().waitForHomePageLoad();

    const frame = authPage.frameLocator('#loginFrame');

console.log('*************** test1 - scenario1 - Execution Finished ************');
})