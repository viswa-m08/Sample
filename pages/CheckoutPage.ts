import { Locator, Page } from '@playwright/test';

export class CheckoutPage {
  private readonly page: Page;
  private readonly shippingFields: { [key: string]: Locator };
  private readonly continueToDeliveryButton: Locator;
  private readonly standardShippingRadio: Locator;
  private readonly continueToPaymentButton: Locator;
  private readonly manualPaymentRadio: Locator;
  private readonly continueToReviewButton: Locator;
  private readonly placeOrderButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.shippingFields = {
      firstName: page.getByTestId('shipping-first-name-input'),
      lastName: page.getByTestId('shipping-last-name-input'),
      address: page.getByTestId('shipping-address-input'),
      postalCode: page.getByTestId('shipping-postal-code-input'),
      city: page.getByTestId('shipping-city-input'),
      country: page.getByTestId('shipping-country-select'),
      email: page.getByTestId('shipping-email-input'),
    };
    this.continueToDeliveryButton = page.getByTestId('submit-address-button');
    this.standardShippingRadio = page.getByRole('radio', { name: /Standard Shipping/ });
    this.continueToPaymentButton = page.getByTestId('submit-delivery-option-button');
    this.manualPaymentRadio = page.getByRole('radio', { name: /Manual Payment/ });
    this.continueToReviewButton = page.getByTestId('submit-payment-button');
    this.placeOrderButton = page.getByTestId('submit-order-button');
  }

  async fillShippingForm(data: { firstName: string; lastName: string; address: string; postalCode: string; city: string; country: string; email: string; }) {
    await this.shippingFields.firstName.fill(data.firstName);
    await this.shippingFields.lastName.fill(data.lastName);
    await this.shippingFields.address.fill(data.address);
    await this.shippingFields.postalCode.fill(data.postalCode);
    await this.shippingFields.city.fill(data.city);
    await this.shippingFields.country.selectOption(data.country);
    await this.shippingFields.email.fill(data.email);
  }

  async continueToDelivery() {
    await this.continueToDeliveryButton.click();
  }

  async selectShippingMethod(method: string) {
    await this.standardShippingRadio.click();
  }

  async continueToPayment() {
    await this.continueToPaymentButton.click();
  }

  async selectPaymentMethod(method: string) {
    await this.manualPaymentRadio.click();
  }

  async continueToReview() {
    await this.continueToReviewButton.click();
  }

  async placeOrder() {
    await this.placeOrderButton.click();
  }
}
