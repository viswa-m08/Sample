# Customer Order to Admin Fulfillment E2E Test

## Application Overview

This end-to-end test covers the full customer order flow from storefront product selection and checkout, through admin order verification and payment capture, ensuring data consistency and correct status transitions.

## Test Scenarios

### 1. Customer Order to Admin Fulfillment

**Seed:** `tests/seed.spec.ts`

#### 1.1. Customer places order, admin captures payment

**File:** `tests/customer-order-to-admin-fulfillment.spec.ts`

**Steps:**
  1. Navigate to http://localhost:8000.
  2. Open the menu and go to the Store.
  3. Select the first available product.
  4. Select a Size (e.g., L).
  5. Click Add to Cart.
  6. Open the cart and proceed to checkout.
  7. Fill all mandatory shipping fields with valid random data, using email: test123@gmail.com.
  8. Continue to Delivery and select Standard Shipping.
  9. Continue to Payment, select Manual Payment, and proceed to Review.
  10. Click Place Order. On the confirmation page, capture and store the Order ID.
  11. Navigate to http://localhost:9000/app/orders.
  12. Find the order in the list using Order ID.
  13. Click the order to open details.
  14. Verify Order Status, Total Amount, and Shipping Address match the data from checkout.
  15. Click Capture Payment and then Confirm.
  16. Verify the order status transitions to 'Captured'.

**Expected Results:**
  - Order is placed and confirmation page displays correct Order ID.
  - Order appears in admin orders list with correct details.
  - Order details match checkout data (status, amount, shipping).
  - Payment capture is successful and order status updates to 'Captured'.
