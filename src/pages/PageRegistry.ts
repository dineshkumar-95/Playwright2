import { Page } from "@playwright/test";
import { LoginPage } from "./LoginPage";
import { SiteSelectPage } from "./SiteSelectPage";
import { HomePage } from "./HomePage";


export class PageRegistry{

    private login?:LoginPage;
    private siteSelect?:SiteSelectPage;
    private home?:HomePage;

    constructor(private readonly page:Page){}

    loginPage():LoginPage{
        if(!this.login){
             this.login = new LoginPage(this.page);
        }
        return this.login;
    }

    siteSelectPage():SiteSelectPage{
        if(!this.siteSelect){
            this.siteSelect = new SiteSelectPage(this.page);
        }
        return this.siteSelect;
    }

    homePage():HomePage{
        if(!this.home){
            this.home = new HomePage(this.page);
        }
        return this.home;
    }

}