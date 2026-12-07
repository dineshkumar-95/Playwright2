import { test as base, Page, BrowserContext, APIRequestContext } from "@playwright/test"
import { PageRegistry } from "../pages/PageRegistry"
import dotenv from 'dotenv';
import path from 'path';
dotenv.config({ path: path.resolve(__dirname, '.env') });



export type WorkerFixture = {
    testEnv: string,
}

type AuthState = Awaited<ReturnType<BrowserContext['storageState']>>;

type SiteContext = {
    appUrl: string,
    siteUrl: string,
    username: string,
    password: string,
    apiBaseUri: string,
    apiKey: string,
    siteId: string,
}

type ApiUiFixtures = {
    siteContext: SiteContext,
    apiContext: APIRequestContext,
    authPage: Page,
    pageRegistry: PageRegistry
}


export function createTest(filesetup?:(input:ApiUiFixtures)=>Promise<void>) {

    let siteContext: SiteContext | undefined;
    let authState: AuthState | undefined;

    const test = base.extend<ApiUiFixtures, WorkerFixture>({

        testEnv:["",{scope:'worker', option:true}],

        siteContext: async ({ }, use) => {
            if (!siteContext) {
                throw new Error("Chargebee site is not created");
            }
            await use(siteContext);
        },
        apiContext: async ({ playwright, siteContext }, use) => {
            const ctx = await playwright.request.newContext({
                baseURL: siteContext.apiBaseUri,
                httpCredentials: {
                    username: siteContext.apiKey,
                    password: "",
                    send: 'always'
                },
                extraHTTPHeaders: {
                    Accept: 'application/json'
                }
            })
            try {
                await use(ctx);
            } finally {
                await ctx.dispose();
            }
        },
        authPage: async ({ browser }, use) => {
            let ctx: BrowserContext | undefined;
            try {
                ctx = await browser.newContext({ storageState: authState });
                const page = await ctx.newPage();
                await use(page);
            } finally {
                if (ctx) {
                    await ctx.close();
                }
            }
        },
        pageRegistry: async ({ authPage }, use) => {
            await use(new PageRegistry(authPage))
        }
    })

    test.beforeAll(async ({ browser,testEnv,playwright }) => {
        let browserCtx: BrowserContext | undefined;
        let apiContext: APIRequestContext | undefined;
        let pageRegistry: PageRegistry | undefined;
        //Hit site creation API and assign the values from respons to site context
        console.log('*************** siteName: ************:-' + testEnv);
        siteContext = {
            appUrl: process.env.CHRISLIBHI_TEST_APP_URL ?? '',
            siteUrl: process.env.CHRISLIBHI_TEST_SITE_URL ?? '',
            username: process.env.CHRISLIBHI_TEST_USERNAME ?? '',
            password: process.env.CHRISLIBHI_TEST_PASSWORD ?? '',
            apiBaseUri: process.env.CHRISLIBHI_TEST_API_BASE_URL ?? '',
            apiKey: process.env.CHRISLIBHI_TEST_API_KEY ?? '',
            siteId: "site_1234",
        }
        
        console.log('*************** siteContext:appUrl ************:-' + siteContext.appUrl);

        try {
        apiContext = await playwright.request.newContext({
                baseURL: siteContext.apiBaseUri,
                httpCredentials: {
                    username: siteContext.apiKey,
                    password: "",
                    send: 'always'
                },
                extraHTTPHeaders: {
                    Accept: 'application/json'
                }
            })
        
            browserCtx = await browser.newContext();
            const authPage = await browserCtx.newPage();
            pageRegistry = new PageRegistry(authPage);
            await authPage.goto(siteContext.appUrl);
            await pageRegistry.loginPage().waitForLoginPageLoad();
            await pageRegistry.loginPage().Login(siteContext.username, siteContext.password);
            await pageRegistry.siteSelectPage().waitForSiteSelectPageLoad();
            authState = await browserCtx.storageState();
            if(filesetup){
                await filesetup({siteContext,apiContext,pageRegistry,authPage});
            }
        } finally {
            if (browserCtx) {
                await browserCtx.close();
            }
            if(apiContext){
                apiContext.dispose();
            }

        }


    })

    test.afterAll(async ({ }) => {
        if (authState) {
            authState = undefined;
        }


    })

    return test;

}

