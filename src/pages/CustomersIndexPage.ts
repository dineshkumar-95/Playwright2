import { expect,Locator,Page } from "@playwright/test";


export class CustomersIndexPage{

    constructor(private readonly page:Page){}


    private threeDot(customerId:string):Locator{
           /*
            I use a private dynamic locator with locator chaining inside my Page Object Model. 
            Instead of hardcoding selectors for every row in a table, 
            I use a parameterized method to resolve the element dynamically at runtime 
            based on test data—while keeping the selector encapsulated from the test layer.
            */

            //Both are correct
        // return this.page.getByRole('row', {name:customerId}).getByTestId("action-trigger")
        return this.page.getByRole('row').filter({hasText:customerId}).getByTestId("action-trigger")

    }


    private get createCustomerBtn():Locator{
        return this.page.getByRole('button',{name:'Create Customer'});
    }

    async waitForCustomerIndexPageLoad():Promise<this>{
        await expect(this.createCustomerBtn).toBeVisible();
        // this.page.waitForTimeout(5000);
        return this;
    }

    async clickThreeDot(customerId:string){
        await this.threeDot(customerId).click();
        // this.page.waitForTimeout(10000);
    }



}