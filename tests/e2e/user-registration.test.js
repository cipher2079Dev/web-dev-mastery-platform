// This file contains end-to-end tests for user registration functionality.

const puppeteer = require('puppeteer');

describe('User Registration', () => {
    let browser;
    let page;

    beforeAll(async () => {
        browser = await puppeteer.launch({ headless: true });
        page = await browser.newPage();
    });

    afterAll(async () => {
        await browser.close();
    });

    test('should register a new user successfully', async () => {
        await page.goto('http://localhost:3000/signup');

        // Fill in the registration form
        await page.type('#username', 'testuser');
        await page.type('#email', 'testuser@example.com');
        await page.type('#password', 'password123');
        await page.type('#confirmPassword', 'password123');

        // Submit the form
        await page.click('#signupButton');

        // Wait for navigation to the dashboard
        await page.waitForNavigation();

        // Check if the user is redirected to the dashboard
        const url = await page.url();
        expect(url).toBe('http://localhost:3000/dashboard');

        // Check for a welcome message
        const welcomeMessage = await page.$eval('.welcome-message', el => el.textContent);
        expect(welcomeMessage).toContain('Welcome, testuser!');
    });

    test('should show error for existing email', async () => {
        await page.goto('http://localhost:3000/signup');

        // Fill in the registration form with an existing email
        await page.type('#username', 'anotheruser');
        await page.type('#email', 'testuser@example.com'); // Existing email
        await page.type('#password', 'password123');
        await page.type('#confirmPassword', 'password123');

        // Submit the form
        await page.click('#signupButton');

        // Wait for the error message to appear
        await page.waitForSelector('.error-message');

        // Check for the error message
        const errorMessage = await page.$eval('.error-message', el => el.textContent);
        expect(errorMessage).toBe('Email already exists.');
    });
});