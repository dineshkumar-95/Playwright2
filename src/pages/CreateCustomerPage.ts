import { expect, Locator, Page } from "@playwright/test";


export class CreateCustomerPage {

    constructor(private readonly page: Page) { }

    private get firstName(): Locator {
        return this.page.locator("#customer_info").getByRole('textbox', { name: 'First Name' });
        // return this.page.getByRole('row', {name:customerId}).getByTestId("action-trigger")
    }

        private get SelectCountryDD(): Locator {
        return this.page.getByText("Select Country");
        // return this.page.getByRole('row', {name:customerId}).getByTestId("action-trigger")
    }

        private countryList(country: string): Locator {
        return this.page.getByRole('option', { name: country });
        // return this.page.getByRole('row', {name:customerId}).getByTestId("action-trigger")
    }

    async waitForCreateCustomerPageLoad(): Promise<this> {
        await expect(this.firstName).toBeVisible();
        return this;
    }

    async selectCountry(country: string) {
        await this.SelectCountryDD.click();
        await this.countryList(country).click();
        // this.page.waitForTimeout(10000);
    }



}