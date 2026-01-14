import { Locator, Page } from '@playwright/test';

export class OrderConfirmationPage {
  private readonly page: Page;
  private readonly orderIdText: Locator;

  constructor(page: Page) {
    this.page = page;
    this.orderIdText = page.getByText(/Order number:/);
  }

  async getOrderId(): Promise<string> {
    const text = await this.orderIdText.textContent();
    if (!text) throw new Error('Order ID not found');
    // Extract order number from text: "Order number: 40"
    const match = text.match(/Order number: (\w+)/);
    if (!match) throw new Error('Order number not found in confirmation');
    return match[1];
  }
}
