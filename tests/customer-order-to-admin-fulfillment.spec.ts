import { test, expect } from '@playwright/test';
import testData from '../testData/data.json';

// Page Objects (to be created/updated as per Project Architecture Guidelines)
import { StorefrontPage } from '../pages/StorefrontPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { OrderConfirmationPage } from '../pages/OrderConfirmationPage';
import { AdminOrdersPage } from '../pages/AdminOrdersPage';
import { AdminOrderDetailsPage } from '../pages/AdminOrderDetailsPage';

test.use({ storageState: 'adminAuth.json' });

test('Customer order to admin fulfillment E2E', async ({ page, context }) => {
  // Step 1-2: Storefront navigation
  const storefront = new StorefrontPage(page);
  await storefront.goto();
  await storefront.openMenu();
  await storefront.gotoStore();

  // Step 3-5: Product selection and add to cart
  await storefront.selectFirstProduct();
  await storefront.selectSize('L');
  await storefront.addToCart();

  // Step 6: Open cart and proceed to checkout
  await storefront.openCart();
  await storefront.proceedToCheckout();

  // Step 7-10: Checkout process
  const checkout = new CheckoutPage(page);
  const shippingData = {
    firstName: 'John',
    lastName: 'Doe',
    address: '123 Main St',
    postalCode: '12345',
    city: 'Copenhagen',
    country: 'Denmark',
    email: 'test123@gmail.com',
  };
  await checkout.fillShippingForm(shippingData);
  await checkout.continueToDelivery();
  await checkout.selectShippingMethod('Standard Shipping');
  await checkout.continueToPayment();
  await checkout.selectPaymentMethod('Manual Payment');
  await checkout.continueToReview();
  await checkout.placeOrder();

  // Step 10: Capture Order ID from confirmation page
  const confirmation = new OrderConfirmationPage(page);
  const orderId = await confirmation.getOrderId();
  expect(orderId).toBeTruthy();

  // Step 11: Navigate to admin orders page
  const adminOrders = new AdminOrdersPage(page);
  await adminOrders.goto();

  // Step 12: Find the order in the list using Order ID
  await adminOrders.searchOrder(orderId);
  await adminOrders.openOrder(orderId);

  // Step 13-16: Verify order details and capture payment
  const adminOrderDetails = new AdminOrderDetailsPage(page);
  await adminOrderDetails.verifyOrderDetails({
    orderId,
    status: 'Awaiting',
    total: '€20.00',
    shipping: shippingData,
  });
  await adminOrderDetails.capturePayment();
  await adminOrderDetails.confirmCapture();
  await adminOrderDetails.verifyOrderStatus('Captured');
});
