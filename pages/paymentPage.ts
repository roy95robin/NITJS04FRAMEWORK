import { Locator, Page } from "@playwright/test";

type PaymentData = {
    cardNumber: string;
    expiryMonth: string;
    expiryYear: string;
    cvv: string;
    cardHolderName: string;
    country: string;
};

export class PaymentPage {
    page: Page;
    paymentMethodHeading: Locator;
    cardNumber: Locator;
    expiryMonth: Locator;
    expiryYear: Locator;
    cvv: Locator;
    cardHolderName: Locator;
    country: Locator;
    placeOrderButton: Locator;
    orderConfirmation: Locator;

    constructor(page: Page) {
        this.page = page;
        this.paymentMethodHeading = this.page.getByText('Payment Method', { exact: true });
        this.cardNumber = this.page.locator('div.field').filter({ hasText: 'Credit Card Number' }).locator('input');
        const expiryFields = this.page.locator('div.field.small').filter({ hasText: 'Expiry Date' }).locator('select');
        this.expiryMonth = expiryFields.nth(0);
        this.expiryYear = expiryFields.nth(1);
        this.cvv = this.page.locator('div.field.small').filter({ hasText: 'CVV Code' }).locator('input');
        this.cardHolderName = this.page.locator('div.field').filter({ hasText: 'Name on Card' }).locator('input');
        this.country = this.page.getByPlaceholder('Select Country');
        this.placeOrderButton = this.page.locator('a.action__submit');
        this.orderConfirmation = this.page.getByText('Thankyou for the order.', { exact: false });
    }

    async placeOrder(data: PaymentData) {
        await this.cardNumber.fill(data.cardNumber);
        await this.expiryMonth.selectOption(data.expiryMonth);
        await this.expiryYear.selectOption(data.expiryYear);
        await this.cvv.fill(data.cvv);
        await this.cardHolderName.fill(data.cardHolderName);

        await this.country.fill('');
        await this.country.pressSequentially(data.country);
        const countryOption = this.page.locator('button.ta-item').filter({ hasText: data.country }).first();
        await countryOption.waitFor();
        await countryOption.click();
        await this.placeOrderButton.click();
    }
}
