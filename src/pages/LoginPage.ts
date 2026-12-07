import { expect, Locator, Page } from "@playwright/test";
import { SiteSelectPage } from "./SiteSelectPage";


export class LoginPage {

    constructor(private readonly page: Page) { }

    private get usernameTB(): Locator {
        return this.page.locator('#users_login_submit').getByRole('textbox', { 'name': 'name@company.com' });
    }

    private get passwordTB(): Locator {
        return this.page.locator('#users_login_submit').getByRole('textbox', { name: 'password' });
    }

    private get signInBtn(): Locator {
        return this.page.locator('#users_login_submit').getByRole('button', { 'name': 'Sign in' });
    }

    async waitForLoginPageLoad(): Promise<this> {
        await expect(this.usernameTB).toBeVisible();
        return this;
    }

    async Login(username:string, password:string):Promise<SiteSelectPage>{
        await this.usernameTB.fill(username);
        await this.passwordTB.fill(password);
        await this.signInBtn.click();
        return new SiteSelectPage(this.page);
    }

}