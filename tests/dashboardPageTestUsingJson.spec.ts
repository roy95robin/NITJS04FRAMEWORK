
import {test,expect} from '@playwright/test'
import { LoginPage } from '../pages/loginPage'
import { dashBoardPage } from '../pages/dashboardPage'
import data from '../testdata/login.json'
import product from '../testdata/product.json'

let lp:LoginPage
let dp:dashBoardPage

 test.beforeEach(async({page}) =>{
        lp = new LoginPage(page)
        dp = new dashBoardPage(page)
        await lp.launchUrl(data.url)
        await lp.loginIntoApplication(data.email,data.password)
        await expect(lp.LoginPageIdentifier).toBeVisible()
    })

    for(let p of product){

test(`Add to cart ${p.productName}`, async() =>{
    await dp.searchProduct(p.productName,' Add To Cart')
    await expect(dp.addToCartMessage).toContainText(p.successMessage)
    await dp.navigateToCart()
})

test(`View Product ${p.productName}`, async() =>{
    await dp.searchProduct(p.productName,' View')
    await expect(dp.viewPageProductName).toHaveText(p.productName)
    
})

}


