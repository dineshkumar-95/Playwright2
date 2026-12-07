import { expect, Page } from "@playwright/test";


export class HomePage{

    constructor(private readonly page:Page){}

    private get customerLink(){
        return this.page.getByTestId('cb-nav-item-customers').getByText('Customers');
    }

    async  waitForHomePageLoad():Promise<this>{
        await expect(this.customerLink).toBeVisible();
        return this;

    }

}