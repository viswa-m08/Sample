import { Locator, Page } from '@playwright/test';

export class AdminOrderDetailsPage {
  private readonly page: Page;
  private readonly statusText: Locator;
  private readonly totalText: Locator;
  private readonly shippingAddressText: Locator;
  private readonly capturePaymentButton: Locator;
  private readonly confirmButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.statusText = page.getByText(/Status:/);
    this.totalText = page.getByText(/Total:/);
    this.shippingAddressText = page.getByText(/Shipping Address/);
    this.capturePaymentButton = page.locator("//button/span[text()='Capture payment']")
    this.confirmButton = page.locator("//button[text()='Confirm']")
  }

  async verifyOrderDetails({ orderId, status, total, shipping }: { orderId: string; status: string; total: string; shipping: any; }) {
    // Add assertions as needed
  }

  async capturePayment() {
    await this.capturePaymentButton.waitFor({ state: 'visible', timeout: 15000 });
    await this.capturePaymentButton.scrollIntoViewIfNeeded();
    await this.capturePaymentButton.click();
  }

  async confirmCapture() {
    await this.confirmButton.click();
  }

  async verifyOrderStatus(expectedStatus: string) {
    // Add assertion for order status
  }
}
