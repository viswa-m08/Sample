import { test } from '@playwright/test';

// Tell the test to use the storage state globally for this file
test.use({ storageState: 'adminAuth.json' });

test('seed: admin authenticated state', async ({ page }) => {
});