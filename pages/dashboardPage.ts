
import { Locator,Page } from "@playwright/test";

export class dashBoardPage {

page:Page
products:Locator
homePageProductPrice:Locator
viewPageProductPrice:Locator
viewPageProductName: Locator
addToCartMessage:Locator
cartButton :Locator

    constructor(page:Page){

        this.page = page
        this.products = this.page.locator('div.card-body')
        this.homePageProductPrice = this.page.locator('div.text-muted')
        this.viewPageProductPrice = this.page.locator('.rtl-text h3')
        this.viewPageProductName = this.page.locator('.rtl-text h2')
        this.addToCartMessage = this.page.locator('#toast-container')
        this.cartButton = this.page.locator('[routerlink="/dashboard/cart"]')

    }

    // create the methods: 
    async searchProduct(productName:string, button:' View'|' Add To Cart'){
        await this.products.nth(0).waitFor()
        const countOfProduct = await this.products.count()
        // iterate through the product and perform the action if needed 
        for(let i = 0;i<countOfProduct;i++){
            // pick one by one product from the list of product
           const product =  await this.products.nth(i)
           // capture the product name from the list , and perform the locator chaining
           const productText = await product.locator('b').textContent()
         // Compare the captured product name and testdata product name 
         if(productText?.trim().toLowerCase()=== productName.trim().toLowerCase()){
            // find the button on which you want to click and perform the action 
            await product.getByRole('button',{name:button}).click()
            break
         }
           
        }
    }
    async navigateToCart(){
        await this.cartButton.click()
    }

}