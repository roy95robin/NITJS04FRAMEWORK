import { expect, test } from '@playwright/test';
import { CartPage } from '../pages/cartPage';
import { dashBoardPage } from '../pages/dashboardPage';
import { LoginPage } from '../pages/loginPage';
import loginData from '../testdata/login.json';
import products from '../testdata/product.json';

const product = products[0];
let cartPage: CartPage;

test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new dashBoardPage(page);
    cartPage = new CartPage(page);

    await loginPage.launchUrl(loginData.url);
    await loginPage.loginIntoApplication(loginData.email, loginData.password);
    await expect(loginPage.LoginPageIdentifier).toBeVisible();
    await dashboardPage.searchProduct(product.productName, ' Add To Cart');
    await cartPage.open();
});

test('displays the added product and proceeds to payment', async ({ page }) => {
    await expect(cartPage.cartHeading).toBeVisible();
    await expect(cartPage.productName(product.productName)).toBeVisible();
    await expect(cartPage.checkoutButton).toBeVisible();

    await cartPage.checkout();
    await expect(page).toHaveURL(/\/dashboard\/order/);
});
