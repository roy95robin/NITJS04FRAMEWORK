
// This is login Page class 
// All the locators and methods of the login page will be present here 
// page class/pages layer, page folder -- all has same meaning 

import { Locator,Page } from "@playwright/test";

// class >> object properties >> constructor(parametarized) >> methods 

// create the class 
export class credPage {

    // constructor creation :: 
    constructor(page){
        this.page = page
        this.email = this.page.getByPlaceholder('email@example.com')
        this.password = this.page.locator('#userPassword')
        this.loginButton = this.page.locator('#login')
        this.errorMessage = this.page.locator('#toast-container')
        this.LoginPageIdentifier=this.page.locator('[routerlink="/dashboard/"]')
    }
    // methods - action that is performed on the page
    async launchUrl(url){
        await this.page.goto(url)
    }
    async loginIntoApplication(username,password){
        await this.email.fill(username)
        await this.password.fill(password)
        await this.loginButton.click()

    }
}