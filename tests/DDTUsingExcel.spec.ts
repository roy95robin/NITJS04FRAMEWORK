
import {test,expect} from '@playwright/test'
import { LoginPage } from '../pages/loginPage'
import { dashBoardPage } from '../pages/dashboardPage'
import { ExcelUtils } from '../utils/excelUtils'
import path from 'node:path'

const filePath = path.join(__dirname,"../testdata/login.xlsx")
const sheetname = "LoginData"
let datas :any
try {
     datas = ExcelUtils.getExceldata(filePath,sheetname)
} catch(e){
    console.log(e);
}

let lp:LoginPage
let dp:dashBoardPage

test.beforeEach(async({page}) =>{
    lp = new LoginPage(page)
    dp = new dashBoardPage(page)
})

for (let product of datas){

test(`Add to cart from excel ${product.productName}`,async()=>{
await lp.launchUrl(product.url)
await lp.loginIntoApplication(product.username, product.password)
await expect(lp.LoginPageIdentifier).toBeVisible()
await dp.searchProduct(product.productName,' Add To Cart')
await expect(dp.addToCartMessage).toHaveText('Product Added To Cart  ')
await dp.navigateToCart()
})

}