// This file contains end-to-end tests for course completion functionality in the web development mastery platform.

const { test, expect } = require('@playwright/test');

test.describe('Course Completion Tests', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000'); // Adjust the URL as needed
  });

  test('User can complete a course', async ({ page }) => {
    // Log in as a user
    await page.click('text=Login');
    await page.fill('input[name="email"]', 'testuser@example.com');
    await page.fill('input[name="password"]', 'password123');
    await page.click('button[type="submit"]');

    // Navigate to the course page
    await page.click('text=Courses');
    await page.click('text=Web Development Mastery');

    // Complete the course
    await page.click('text=Start Course');
    await page.click('text=Next Lesson');
    await page.click('text=Complete Lesson');
    
    // Verify course completion
    await page.click('text=Finish Course');
    const completionMessage = await page.locator('.completion-message').innerText();
    expect(completionMessage).toContain('Congratulations! You have completed the course.');
  });

  test('User progress is saved', async ({ page }) => {
    // Log in as a user
    await page.click('text=Login');
    await page.fill('input[name="email"]', 'testuser@example.com');
    await page.fill('input[name="password"]', 'password123');
    await page.click('button[type="submit"]');

    // Navigate to the course page
    await page.click('text=Courses');
    await page.click('text=Web Development Mastery');

    // Complete part of the course
    await page.click('text=Start Course');
    await page.click('text=Next Lesson');
    
    // Log out
    await page.click('text=Logout');

    // Log back in
    await page.click('text=Login');
    await page.fill('input[name="email"]', 'testuser@example.com');
    await page.fill('input[name="password"]', 'password123');
    await page.click('button[type="submit"]');

    // Verify that progress is saved
    await page.click('text=Courses');
    await page.click('text=Web Development Mastery');
    const lessonStatus = await page.locator('.lesson-status').innerText();
    expect(lessonStatus).toContain('In Progress');
  });

});