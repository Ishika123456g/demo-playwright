import { test, expect } from '@playwright/test';

test('Login Test', async ({ page }) => {
  await page.goto('http://66.116.198.68:8077/login/');

  await page.getByPlaceholder("Enter Phone Number").fill('243827806161') 

  await page.getByPlaceholder("Enter Password").fill('Mobapps@123')

  await page.locator('button[type="submit"]').click()   

  await expect(page).toHaveURL(/administration/); 
      
  await page.getByText("Manage Customers").click()    

  await page.getByLabel("Search:").fill("john")  
        
  await page.waitForTimeout(3000) 

  await page.locator('button.adminbtn').click();
  
  await page.locator('a[href="/logout"]').click();

  await expect(page).toHaveURL(/login/)
});
