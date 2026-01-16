import { test, expect } from '@playwright/test';

test.describe('ToDo App Tests', () => {
  
  // 1. Add a new todo item
  test('should add a new todo item', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc#/');
    await page.fill('.new-todo', 'Test Task');
    await page.press('.new-todo', 'Enter');
    const taskText = await page.textContent('.todo-list li');
    expect(taskText).toBe('Test Task');
  }); 

  // 2. Display todo count
  test('should display the correct todo count', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc#/');
    await page.fill('.new-todo', 'Task 1');
    await page.press('.new-todo', 'Enter');
    const todoCount = await page.textContent('.todo-count');
    expect(todoCount).toContain('1 item left');
  });

  // 3. Mark todo as complete
  test('should mark a todo as complete', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc#/');
    await page.fill('.new-todo', 'Complete Task');
    await page.press('.new-todo', 'Enter');
    await page.click('.toggle');
    const isChecked = await page.isChecked('.toggle');
    expect(isChecked).toBe(true);
  });

  // 4. Mark todo as incomplete
  test('should mark a todo as incomplete', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc#/');
    await page.fill('.new-todo', 'Task to Uncheck');
    await page.press('.new-todo', 'Enter');
    await page.click('.toggle');
    await page.click('.toggle');
    const isChecked = await page.isChecked('.toggle');
    expect(isChecked).toBe(false);
  });

  // 5. Delete a todo item
  test('should delete a todo item', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc#/');
    await page.fill('.new-todo', 'Delete Task');
    await page.press('.new-todo', 'Enter');
    const todo = page.locator('.todo-list li').first();

    await todo.hover();
    await todo.locator('button.destroy').click();
    const taskCount = await page.locator('.todo-list li').count();
    expect(taskCount).toBe(0);
  });

  // 6. Edit a todo item
  test('should edit a todo item', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc#/');
    await page.fill('.new-todo', 'Editable Task');
    await page.press('.new-todo', 'Enter');
    const todoLabel = await page.locator('.todo-list li label').first();
    await todoLabel.dblclick();
    await page.fill('.edit', 'Updated Task');
    await page.press('.edit', 'Enter');
    const updatedText = await page.textContent('.todo-list li label');
    expect(updatedText).toBe('Updated Task');
  });

  // 7. Filter todos by status (All/Active/Completed)
//   test('should filter todos by status', async ({ page }) => {
//     await page.goto('https://demo.playwright.dev/todomvc#/');
//     await page.fill('.new-todo', 'Filter Test Task');
//     await page.press('.new-todo', 'Enter');
//     await page.click('.toggle');
//     await page.click('.filters li:nth-child(2) a'); // Active filter
//     const activeTasks = await page.locator('.todo-list li').count();
//     expect(activeTasks).toBe(0);
//   });

//   // 8. Clear completed todos
//   test('should clear completed todos', async ({ page }) => {
//     await page.goto('https://demo.playwright.dev/todomvc#/');
//     await page.fill('.new-todo', 'Completed Task');
//     await page.press('.new-todo', 'Enter');
//     await page.click('.toggle');
//     await page.click('.clear-completed');
//     const remainingTasks = await page.locator('.todo-list li').count();
//     expect(remainingTasks).toBe(0);
//   });

// //   9. Empty state display
//   test('should display empty state message', async ({ page }) => {
//     await page.goto('https://demo.playwright.dev/todomvc#/'); 
//     const emptyStateMessage = await page.textContent('.todo-list');
//     expect(emptyStateMessage).toBe('');
//   });

//   // 10. Persist todos after page refresh
//   test('should persist todos after refresh', async ({ page }) => {
//     await page.goto('https://demo.playwright.dev/todomvc#/'); 
//     await page.fill('.new-todo', 'Persist Task');
//     await page.press('.new-todo', 'Enter');
//     await page.reload();
//     const taskText = await page.textContent('.todo-list li');
//     expect(taskText).toBe('Persist Task');
//   });

//   // 11. Keyboard support (Escape and Enter)
//   test('should support Escape and Enter keys for editing', async ({ page }) => {
//     await page.goto('https://demo.playwright.dev/todomvc#/'); 
//     await page.fill('.new-todo', 'Keyboard Task');
//     await page.press('.new-todo', 'Enter');
//     await page.dblclick('.todo-list li label');
//     await page.fill('.edit', 'Updated Task with Enter');
//     await page.press('.edit', 'Enter');
//     const updatedText = await page.textContent('.todo-list li label');
//     expect(updatedText).toBe('Updated Task with Enter');
//   });

//   // 12. Edit todo with empty text
//   test('should delete todo if text is cleared during edit', async ({ page }) => {
//     await page.goto('https://demo.playwright.dev/todomvc#/'); 
//     await page.fill('.new-todo', 'Task to Delete');
//     await page.press('.new-todo', 'Enter');
//     await page.dblclick('.todo-list li label');
//     await page.fill('.edit', '');
//     await page.press('.edit', 'Enter');
//     const taskCount = await page.locator('.todo-list li').count();
//     expect(taskCount).toBe(0);
//   });

//   // 13. Toggle all todos
//   test('should toggle all todos as complete/incomplete', async ({ page }) => {
//     await page.goto('https://demo.playwright.dev/todomvc#/'); 
//     await page.fill('.new-todo', 'Task 1');
//     await page.press('.new-todo', 'Enter');
//     await page.fill('.new-todo', 'Task 2');
//     await page.press('.new-todo', 'Enter');
//     await page.click('.toggle-all');
//     const isChecked = await page.isChecked('.toggle');
//     expect(isChecked).toBe(true);
//   });
});
