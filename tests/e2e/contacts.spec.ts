import { test, expect } from '@playwright/test';

test ('User can successfully add a new contact', async ({ page }) => {
    // 1. Go to app
    await page.goto('/');

    // 2. Fill out form using data-testid attributes
    await page.getByTestId('contact-name-input').fill('Alice Rocket');
    await page.getByTestId('contact-email-input').fill('alice@gmail.com');

    // 3. Click add button
    await page.getByTestId('add-contact-button').click();

    // 4. Assert (Confirm) the success message actually shows
    const successMsg = page.getByTestId('success-message');
    await expect(successMsg).toBeVisible();
    await expect(successMsg).toHaveText('Contact added successfully!');

    // 5. Assert the contact appears in list
    const contactList = page.getByTestId('contact-list');
    await expect(contactList).toContainText('Alice Rocket');
});