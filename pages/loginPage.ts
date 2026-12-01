
// This is login Page class 
// All the locators and methods of the login page will be present here 
// page class/pages layer, page folder -- all has same meaning 

import { Locator,Page } from "@playwright/test";

// class >> object properties >> constructor(parametarized) >> methods 

// create the class 
export class LoginPage {

    // class consist of properties-- locator and methods
    page :Page
    email: Locator
    password:Locator
    loginButton:Locator
    errorMessage:Locator
    LoginPageIdentifier:Locator

    // constructor creation :: 
    // in framework constructor will always be paramteraized. 
    constructor(page:Page){
        this.page = page
        this.email = this.page.getByPlaceholder('email@example.com')
        this.password = this.page.locator('#userPassword')
        this.loginButton = this.page.locator('#login')
        this.errorMessage = this.page.locator('#toast-container')
        this.LoginPageIdentifier=this.page.locator('[routerlink="/dashboard/"]')
    }
    // methods - action that is performed on the page
    async launchUrl(url:string){
        await this.page.goto(url)
    }
    async loginIntoApplication(username:string,password:string){
        await this.email.fill(username)
        await this.password.fill(password)
        await this.loginButton.click()

    }
}