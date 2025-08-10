import { test, expect } from '@playwright/test';

test.describe('Authentication End-to-End Tests', () => {
  test('User can register', async ({ page }) => {
    await page.goto('/register');
    await page.fill('#username', 'testuser');
    await page.fill('#email', 'testuser@example.com');
    await page.fill('#password', 'SecurePassword123');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/dashboard');
  });

  test('User can log in', async ({ page }) => {
    await page.goto('/login');
    await page.fill('#email', 'testuser@example.com');
    await page.fill('#password', 'SecurePassword123');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/dashboard');
  });

  test('User can log out', async ({ page }) => {
    await page.goto('/dashboard');
    await page.click('#logout-button');
    await expect(page).toHaveURL('/login');
  });
});