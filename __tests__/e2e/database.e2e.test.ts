import { test, expect } from '@playwright/test';

test('Projects Dashboard should load correctly', async ({ page }) => {
  await page.goto('http://localhost:3000');
  await expect(page).toHaveTitle('Project Management Dashboard');

  const projectList = await page.$$('.project-item');
  expect(projectList.length).toBeGreaterThan(0);
});

test('Create new project flow', async ({ page }) => {
  await page.goto('http://localhost:3000/projects/new');

  await page.fill('input[name="name"]', 'E2E Project');
  await page.fill('textarea[name="description"]', 'E2E Description');
  await page.click('text=Create Project');

  const successMessage = await page.waitForSelector('text=Project created successfully');
  expect(successMessage).toBeTruthy();
});