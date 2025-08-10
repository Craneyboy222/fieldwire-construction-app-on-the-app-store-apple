import { test, expect } from '@playwright/test';

test.describe('User Management End-to-End Tests', () => {
  test('Admin can create a user', async ({ page }) => {
    await page.goto('/admin/users');
    await page.click('#create-user-button');
    await page.fill('#username', 'newuser');
    await page.fill('#email', 'newuser@example.com');
    await page.selectOption('#role', 'User');
    await page.click('button[type="submit"]');
    await expect(page.locator('text=newuser')).toBeVisible();
  });

  test('Admin can delete a user', async ({ page }) => {
    await page.goto('/admin/users');
    await page.click('text=newuser // following-sibling::button[text()="Delete"]');
    await page.click('button.confirm');
    await expect(page.locator('text=newuser')).not.toBeVisible();
  });
});