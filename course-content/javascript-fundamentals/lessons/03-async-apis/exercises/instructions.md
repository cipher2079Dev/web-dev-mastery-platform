# Instructions for Async APIs Exercise

## Objective
In this exercise, you will learn how to work with asynchronous APIs using the Fetch API in JavaScript. You will create a simple web application that fetches data from a public API and displays it on the page.

## Instructions

### Step 1: Set Up Your Project
1. Create a new folder for this exercise called `fetch-data`.
2. Inside the `fetch-data` folder, create the following files:
   - `index.html`
   - `styles.css`
   - `script.js`

### Step 2: HTML Structure
In `index.html`, set up a basic HTML structure:
- Include a `<head>` section with a title and a link to your `styles.css`.
- In the `<body>`, create:
  - A header with a title for your app.
  - A section to display the fetched data (e.g., a `<div>` with an ID of `data-container`).
  - A button to trigger the data fetch (e.g., a `<button>` with an ID of `fetch-button`).

### Step 3: Styling
In `styles.css`, add some basic styles to make your app look presentable:
- Style the header with a background color and center the text.
- Style the button to make it visually appealing.
- Add some padding and margins to the data container.

### Step 4: Fetching Data
In `script.js`, write the JavaScript code to:
1. Select the button and the data container using `document.getElementById`.
2. Add an event listener to the button that triggers a function to fetch data when clicked.
3. Inside the fetch function:
   - Use the Fetch API to get data from a public API (e.g., JSONPlaceholder or any other API of your choice).
   - Convert the response to JSON.
   - Display the fetched data in the `data-container` by creating HTML elements dynamically.

### Step 5: Testing
1. Open `index.html` in your browser.
2. Click the button to fetch data and ensure it displays correctly in the data container.
3. Test the application by refreshing the page and clicking the button again.

### Step 6: Bonus Challenge
- Add error handling to your fetch request to display an error message if the API call fails.
- Style the error message to make it noticeable.

## Submission
Once you have completed the exercise, submit your `fetch-data` folder containing all the files. Ensure your code is clean and well-commented for clarity.

Good luck, and have fun coding!