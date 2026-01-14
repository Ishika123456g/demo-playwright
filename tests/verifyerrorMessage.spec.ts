import { test, expect } from '@playwright/test';
test('verify error message', async ({ page }) => {

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  console.log("page height",page.viewportSize()?.height) 

  console.log("page width",page.viewportSize()?.width)
  
  await page.getByPlaceholder('Username').fill('Admin'); 
  await page.getByPlaceholder('Password').fill('Admin1234');
 
  await page.locator('button[type="submit"]').click();

  const errorLocator = page.locator('.oxd-alert-content-text'); 

  // Wait until error message appears
  await expect(errorLocator).toBeVisible(); 

  // Get error text
  const error_message = await errorLocator.textContent();

  console.log('Error message:', error_message);

  await expect(error_message?.includes("Invalid")).toBeTruthy()
});