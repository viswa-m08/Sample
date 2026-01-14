import { Locator, Page } from '@playwright/test';
import testData from '../testData/data.json';

export class AdminOrdersPage {
  private readonly page: Page;
  private readonly searchInput: Locator;
  private readonly orderRow: (orderId: string) => Locator;

  constructor(page: Page) {
    this.page = page;
    // Use the visible searchbox role for the search input
    this.searchInput = page.getByRole('searchbox', { name: 'Search' });
    // Use the order link by accessible name (e.g., '#44')
    this.orderRow = (orderId: string) => page.getByRole('link', { name: `#${orderId}` });
  }

  async goto() {
    await this.page.goto(testData.urls.adminOrders);
  }

  async searchOrder(orderId: string) {
    await this.searchInput.fill(orderId);
    await this.page.keyboard.press('Enter');
  }

  async openOrder(orderId: string) {
    await this.orderRow(orderId).click();
  }
}
