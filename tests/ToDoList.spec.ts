import { test, expect } from '@playwright/test';

test('add a new task to the to-do list', async ({ page }) => {
  // Navigate to the demo ToDoMVC app
  await page.goto('https://demo.playwright.dev/todomvc#/');

  // Add a new task
  await page.fill('.new-todo', 'Test Task 1');
  await page.press('.new-todo', 'Enter'); 
  await page.waitForTimeout(2000)
  
  await page.fill('.new-todo', 'Test Task 2');  
  await page.press('.new-todo', 'Enter');    
  await page.waitForTimeout(2000)       

  // Verify that the task is added
  
  const firstTodo = page
    .locator('ul.todo-list li[data-testid="todo-item"]')
    .first();
  console.log("firstTodo",firstTodo)
    
  await expect(firstTodo.locator('[data-testid="todo-title"]'))
    .toHaveText('Test Task 1')
      
  await page.waitForTimeout(2000)
  
  await firstTodo.locator('.toggle').check();

  await expect(firstTodo.locator('.toggle')).toBeChecked();
   
  await page.waitForTimeout(2000) 
  
  await page.locator('a[href="#/active"]').click();
  await expect(page.locator('a[href="#/active"]')).toHaveClass(/selected/);

  await page.waitForTimeout(2000)
  await page.locator('a[href="#/completed"]').click();
  await expect(page.locator('a[href="#/completed"]')).toHaveClass(/selected/);
  await page.waitForTimeout(2000)

});
