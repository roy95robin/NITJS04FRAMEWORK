
import {test,expect} from '@playwright/test'
import { LoginPage } from '../pages/loginPage' // locators and methods are coming from page class
import data from '../testdata/login.json' // testdata are coming from testdata>> login.json

let lp:LoginPage // creating the reference of login class at global variable
test.beforeEach(async({page}) =>{
   lp = new LoginPage(page) // object of class 
  await lp.launchUrl(data.url)
})

test('valid login',async() =>{
await lp.loginIntoApplication(data.email, data.password)
await expect(lp.LoginPageIdentifier).toBeVisible()
})
test('invalid login',async() =>{
await lp.loginIntoApplication(data.email, data.invalidPassword)
await expect(lp.errorMessage).toBeVisible()
})