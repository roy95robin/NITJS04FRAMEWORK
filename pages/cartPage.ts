import { Locator, Page } from "@playwright/test";

export class CartPage {
     page: Page;
     cartHeading: Locator;
     checkoutButton: Locator;
     continueShoppingButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cartHeading = this.page.getByRole('heading', { name: 'My Cart' });
        this.checkoutButton = this.page.getByRole('button', { name: /Checkout/ });
        this.continueShoppingButton = this.page.getByRole('button', { name: /Continue Shopping/ });
    }

    productName(name: string): Locator {
        return this.page.getByRole('heading', { name, exact: true });
    }

    async open() {
        await this.page.locator('[routerlink="/dashboard/cart"]').click();
    }

    async checkout() {
        await this.checkoutButton.click();
    }
}
