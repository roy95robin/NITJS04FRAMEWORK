import { expect, test } from '@playwright/test';
import { CartPage } from '../pages/cartPage';
import { dashBoardPage } from '../pages/dashboardPage';
import { LoginPage } from '../pages/loginPage';
import { PaymentPage } from '../pages/paymentPage';
import loginData from '../testdata/login.json';
import paymentData from '../testdata/payment.json';
import products from '../testdata/product.json';

const product = products[0];
let paymentPage: PaymentPage;

test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new dashBoardPage(page);
    const cartPage = new CartPage(page);
    paymentPage = new PaymentPage(page);

    await loginPage.launchUrl(loginData.url);
    await loginPage.loginIntoApplication(loginData.email, loginData.password);
    await expect(loginPage.LoginPageIdentifier).toBeVisible();
    await dashboardPage.searchProduct(product.productName, ' Add To Cart');
    await cartPage.open();
    await cartPage.checkout();
    await expect(paymentPage.paymentMethodHeading).toBeVisible();
});

test('places an order with valid payment details', async ({ page }) => {
    await paymentPage.placeOrder(paymentData);

    await expect(page).toHaveURL(/\/dashboard\/thanks/);
    await expect(paymentPage.orderConfirmation).toBeVisible();
});
