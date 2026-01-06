import { Page } from "@playwright/test";
import HomePage from "./Homepage";

export default class LoginPage{
    private readonly usernameInputSelector: string= "#username";
    private readonly passwordInputSelector: string= "#password";
    private readonly loginButtonSelector: string= "#Login";

    constructor(private page: Page){}

    async navigateToLoginPage(){
        await this.page.goto("/");
    }

    async fillUsername(username: string){
        await this.page.locator(this.usernameInputSelector).fill(username)
    }

    async fillPassword(password: string){
        await this.page.locator(this.passwordInputSelector).fill(password)
    }

    async clickLoginButton(){
        await this.page
            .locator(this.loginButtonSelector)
            .click()
            .catch((err)=>{
                console.error(`Error clicking on login button: ${err}`)
                throw err
            })
        
        const homepage = new HomePage(this.page)

        return homepage
    }


}