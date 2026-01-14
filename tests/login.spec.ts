import { test, expect } from '@playwright/test';

test('Login Test', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  await page.getByPlaceholder("Username").fill('Admin')

  await page.locator("input[name='password']").fill('admin123')

  await page.locator('button[type="submit"]').click()

  await expect(page).toHaveURL(/dashboard/);

  await page.waitForTimeout(5000)

  await page.getByAltText("profile picture").first().click()

  await page.waitForTimeout(3000)
  // i can use this 
  // await page.getByText("Logout").click()
  // sometimes i can use this also

  await page.getByText("Logout").waitFor({ state: 'visible' });
  await page.getByText("Logout").click();

  await expect(page).toHaveURL(/login/)

  await page.waitForTimeout(3000)
});


