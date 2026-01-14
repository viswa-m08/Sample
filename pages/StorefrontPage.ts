import { Locator, Page } from '@playwright/test';
import testData from '../testData/data.json';

export class StorefrontPage {
  private readonly page: Page;
  private readonly menuButton: Locator;
  private readonly storeLink: Locator;
  private readonly firstProduct: Locator;
  private readonly sizeButton: (size: string) => Locator;
  private readonly addToCartButton: Locator;
  private readonly cartButton: Locator;
  private readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.menuButton = page.getByRole('button', { name: 'Menu' });
    // Use test id to uniquely identify the Store link
    this.storeLink = page.getByTestId('store-link');
    // Use .first() to select only the first product link
    this.firstProduct = page.getByRole('link', { name: /Thumbnail Medusa .+ €/ }).first();
    this.sizeButton = (size: string) => page.getByRole('button', { name: size, exact: true });
    this.addToCartButton = page.getByRole('button', { name: 'Add to cart' });
    this.cartButton = page.getByRole('button', { name: /Cart \(\d+\)/ });
    // Use the button with the exact accessible name 'Go to checkout'
    this.checkoutButton = page.getByRole('button', { name: 'Go to checkout' });
  }

  async goto() {
    await this.page.goto(testData.urls.storefront);
  }

  async openMenu() {
    await this.menuButton.click();
  }

  async gotoStore() {
    await this.storeLink.click();
  }

  async selectFirstProduct() {
    // If nav menu popup is present, close it before clicking the product
    const navMenuPopup = this.page.locator('[data-testid="nav-menu-popup"]');
    if (await navMenuPopup.isVisible()) {
      // Try to close the menu by clicking outside or pressing Escape
      await this.page.keyboard.press('Escape');
      await navMenuPopup.waitFor({ state: 'hidden', timeout: 2000 }).catch(() => {});
    }
    await this.firstProduct.click();
  }

  async selectSize(size: string) {
    await this.sizeButton(size).click();
  }

  async addToCart() {
    await this.addToCartButton.click();
  }

  async openCart() {
    await this.cartButton.click();
  }

  async proceedToCheckout() {
    // Wait for the checkout button to be visible and enabled, scroll into view, and increase timeout
    try {
      await this.checkoutButton.waitFor({ state: 'visible', timeout: 15000 });
      await this.checkoutButton.scrollIntoViewIfNeeded();
      await this.checkoutButton.click();
    } catch (e) {
      // If not found, refresh the page and try again
      await this.page.reload();
      await this.checkoutButton.waitFor({ state: 'visible', timeout: 15000 });
      await this.checkoutButton.scrollIntoViewIfNeeded();
      await this.checkoutButton.click();
    }
  }
}
