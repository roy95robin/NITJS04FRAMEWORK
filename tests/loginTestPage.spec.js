
import {test,expect} from '@playwright/test'
import { credPage } from '../pages/credPage'
import data from '../testdata/login.json'

let lps
test.beforeEach(async({page}) =>{
   lps = new credPage(page) // object of class 
  await lps.launchUrl(data.url)
})

test('valid login',async() =>{
await lps.loginIntoApplication(data.email, data.password)
await expect(lps.LoginPageIdentifier).toBeVisible()
})
test('invalid login',async() =>{
await lps.loginIntoApplication(data.email, data.invalidPassword)
await expect(lps.errorMessage).toBeVisible()
})