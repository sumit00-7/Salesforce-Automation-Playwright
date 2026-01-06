import test from "@playwright/test";
import LoginPage from "../pages/LoginPage";

test('test', async({page})=>{
    const loginpage = new LoginPage(page)

    await loginpage.navigateToLoginPage()
    await loginpage.fillUsername("sbhatt.pwn223@agentforce.com")
    await loginpage.fillPassword("Automation@123")

    const homepage = await loginpage.clickLoginButton()
    await homepage.expectServiceTitleToBeVisible()
})