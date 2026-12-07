import{expect,Locator,Page} from "@playwright/test"
import { HomePage } from "./HomePage";

export class SiteSelectPage{

    constructor(private readonly page:Page){}
    private get testSiteBtn():Locator{
        return this.page.getByText('TEST Site');
    }

    async waitForSiteSelectPageLoad():Promise<this>{
        await expect(this.testSiteBtn).toBeVisible();
        return this;
    }

    async clickTestSiteBtn():Promise<HomePage>{
        await this.testSiteBtn.click();
        return new HomePage(this.page);
    }

}